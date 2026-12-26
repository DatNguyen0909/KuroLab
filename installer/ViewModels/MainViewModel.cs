using System;
using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Media;
using KuroLabSetup.Models;
using KuroLabSetup.Services;

namespace KuroLabSetup.ViewModels
{
    public sealed class MainViewModel : INotifyPropertyChanged
    {
        private readonly InstallerService service = new InstallerService();
        private readonly LocalizationService loc = LocalizationService.Instance;

        private bool isBusy = false;
        private int currentStep = 0; // 0: Config/Location, 1: EULA, 2: Installing, 3: Done
        private string installLocation;
        private bool enableAutoGuard = true;
        private bool relaunchAfter = true;
        private int progressPercent = 0;
        private string statusText = "";
        private string logText = "";
        private bool lastActionFailed = false;
        private EnvironmentStatus env = new EnvironmentStatus();

        public event PropertyChangedEventHandler PropertyChanged;
        public event Action RequestClose;
        public event Func<string, string> RequestBrowseFolder;

        public RelayCommand ToggleLanguageCommand { get; private set; }
        public RelayCommand BrowseFolderCommand { get; private set; }
        public RelayCommand GoToEulaCommand { get; private set; }
        public RelayCommand BackToConfigCommand { get; private set; }
        public RelayCommand CancelCommand { get; private set; }
        public AsyncRelayCommand AgreeAndInstallCommand { get; private set; }
        public AsyncRelayCommand UninstallCommand { get; private set; }

        public MainViewModel()
        {
            installLocation = service.DefaultAgDir;
            loc.LanguageChanged += (s, e) => NotifyAll();

            ToggleLanguageCommand = new RelayCommand(() => { loc.ToggleLanguage(); });
            BrowseFolderCommand = new RelayCommand(BrowseFolder, () => !IsBusy);
            GoToEulaCommand = new RelayCommand(() => { CurrentStep = 1; }, () => env.AntigravityFound && !IsBusy);
            BackToConfigCommand = new RelayCommand(() => { CurrentStep = 0; }, () => !IsBusy);
            CancelCommand = new RelayCommand(() => { if (!IsBusy) RequestClose?.Invoke(); }, () => !IsBusy);
            AgreeAndInstallCommand = new AsyncRelayCommand(RunInstallAsync, () => env.AntigravityFound && !IsBusy);
            UninstallCommand = new AsyncRelayCommand(RunUninstallAsync, () => env.AntigravityFound && !IsBusy);
        }

        public bool IsVi
        {
            get { return loc.IsVietnamese; }
            set { loc.SetLanguage(value ? LocalizationService.VietnameseCode : LocalizationService.EnglishCode); }
        }

        public bool IsBusy
        {
            get { return isBusy; }
            private set
            {
                if (SetField(ref isBusy, value))
                {
                    OnPropertyChanged("IsNotBusy");
                    RaiseAllCommands();
                }
            }
        }

        public bool IsNotBusy { get { return !isBusy; } }

        public int CurrentStep
        {
            get { return currentStep; }
            private set
            {
                if (SetField(ref currentStep, value))
                {
                    OnPropertyChanged("Step0Visibility");
                    OnPropertyChanged("Step1Visibility");
                    OnPropertyChanged("Step2Visibility");
                    OnPropertyChanged("Step3Visibility");
                    OnPropertyChanged("StepTitle");
                    OnPropertyChanged("Dot0Brush");
                    OnPropertyChanged("Dot1Brush");
                    OnPropertyChanged("Dot2Brush");
                    OnPropertyChanged("Dot3Brush");
                    OnPropertyChanged("Line01Brush");
                    OnPropertyChanged("Line12Brush");
                    OnPropertyChanged("Line23Brush");
                }
            }
        }

        public Visibility Step0Visibility { get { return currentStep == 0 ? Visibility.Visible : Visibility.Collapsed; } }
        public Visibility Step1Visibility { get { return currentStep == 1 ? Visibility.Visible : Visibility.Collapsed; } }
        public Visibility Step2Visibility { get { return currentStep == 2 ? Visibility.Visible : Visibility.Collapsed; } }
        public Visibility Step3Visibility { get { return currentStep == 3 ? Visibility.Visible : Visibility.Collapsed; } }

        public SolidColorBrush Dot0Brush { get { return BrushHex(currentStep >= 0 ? "#6366F1" : "#334155"); } }
        public SolidColorBrush Dot1Brush { get { return BrushHex(currentStep >= 1 ? "#6366F1" : "#334155"); } }
        public SolidColorBrush Dot2Brush { get { return BrushHex(currentStep >= 2 ? "#6366F1" : "#334155"); } }
        public SolidColorBrush Dot3Brush { get { return BrushHex(currentStep >= 3 ? "#34D399" : "#334155"); } }
        public SolidColorBrush Line01Brush { get { return BrushHex(currentStep >= 1 ? "#6366F1" : "#25314B"); } }
        public SolidColorBrush Line12Brush { get { return BrushHex(currentStep >= 2 ? "#6366F1" : "#25314B"); } }
        public SolidColorBrush Line23Brush { get { return BrushHex(currentStep >= 3 ? "#34D399" : "#25314B"); } }

        public string InstallLocation
        {
            get { return installLocation; }
            set
            {
                if (SetField(ref installLocation, value))
                {
                    _ = RefreshEnvironmentAsync();
                }
            }
        }

        public bool EnableAutoGuard
        {
            get { return enableAutoGuard; }
            set { SetField(ref enableAutoGuard, value); }
        }

        public bool RelaunchAfter
        {
            get { return relaunchAfter; }
            set { SetField(ref relaunchAfter, value); }
        }

        public int ProgressPercent
        {
            get { return progressPercent; }
            private set
            {
                int clamped = Math.Max(0, Math.Min(100, value));
                if (SetField(ref progressPercent, clamped))
                {
                    OnPropertyChanged("ProgressPercentText");
                    OnPropertyChanged("ProgressRatio");
                }
            }
        }

        public string ProgressPercentText { get { return progressPercent + "%"; } }
        public double ProgressRatio { get { return progressPercent / 100.0; } }

        public string StatusText
        {
            get { return statusText; }
            private set { SetField(ref statusText, value); }
        }

        public string LogText
        {
            get { return logText; }
            private set { SetField(ref logText, value); }
        }

        // Localized Labels (backed by Components/Languages/vi.json & en.json)
        public string LangCode { get { return loc.GetString("LangCode"); } }

        public string StepTitle
        {
            get
            {
                switch (currentStep)
                {
                    case 0: return loc.GetString("Step_ConfigTitle");
                    case 1: return loc.GetString("Step_EulaTitle");
                    case 2: return loc.GetString("Step_InstallingTitle");
                    default: return lastActionFailed
                        ? loc.GetString("Step_DoneFailedTitle")
                        : loc.GetString("Step_DoneSuccessTitle");
                }
            }
        }

        public string VersionLabel { get { return loc.GetString("Label_Version"); } }
        public string VersionValue { get { return "KuroLab v1.0"; } }
        public string LocationLabel { get { return loc.GetString("Label_Location"); } }
        public string BrowseLabel { get { return loc.GetString("Btn_Browse"); } }
        public string OptGuardTitle { get { return loc.GetString("Opt_GuardTitle"); } }
        public string OptGuardSub { get { return loc.GetString("Opt_GuardSub"); } }
        public string OptLaunchTitle { get { return loc.GetString("Opt_LaunchTitle"); } }

        public string EulaHint { get { return loc.GetString("Eula_Hint"); } }
        public string EulaFullText { get { return loc.GetString("Eula_FullText"); } }

        public string RestoreLabel { get { return loc.GetString("Btn_Restore"); } }
        public string CancelLabel { get { return loc.GetString("Btn_Cancel"); } }
        public string ContinueLabel { get { return loc.GetString("Btn_Continue"); } }
        public string BackLabel { get { return loc.GetString("Btn_Back"); } }
        public string DisagreeLabel { get { return loc.GetString("Btn_Disagree"); } }
        public string AgreeInstallLabel { get { return loc.GetString("Btn_AgreeInstall"); } }
        public string FinishLabel { get { return loc.GetString("Btn_Finish"); } }

        public string AgBadgeText
        {
            get
            {
                if (!env.AntigravityFound) return loc.GetString("Badge_NotFound");
                string ver = string.IsNullOrEmpty(env.AntigravityVersion) ? "" : " v" + env.AntigravityVersion;
                string kl = env.KuroLabInstalled ? loc.GetString("Badge_KuroLabActive") : "";
                return loc.GetString("Badge_Detected") + ver + kl;
            }
        }
        public SolidColorBrush AgBadgeBrush { get { return BrushHex(env.AntigravityFound ? "#34D399" : "#F87171"); } }
        public SolidColorBrush DoneIconBrush { get { return BrushHex(lastActionFailed ? "#F87171" : "#34D399"); } }
        public string DoneIconGlyph { get { return lastActionFailed ? "!" : "✓"; } }

        public async Task InitializeAsync()
        {
            await RefreshEnvironmentAsync();
        }

        private async Task RefreshEnvironmentAsync()
        {
            string dir = InstallLocation;
            env = await Task.Run(() => service.InspectEnvironment(dir));
            NotifyAll();
            RaiseAllCommands();
        }

        private void BrowseFolder()
        {
            if (RequestBrowseFolder == null) return;
            string picked = RequestBrowseFolder(InstallLocation);
            if (!string.IsNullOrWhiteSpace(picked))
            {
                InstallLocation = picked;
            }
        }

        private async Task RunInstallAsync()
        {
            IsBusy = true;
            lastActionFailed = false;
            LogText = "";
            CurrentStep = 2;

            string dir = InstallLocation;
            bool guard = EnableAutoGuard;
            bool relaunch = RelaunchAfter;
            bool success = false;

            await Task.Run(() =>
            {
                try
                {
                    service.Install(dir, guard, (pct, step) => SetProgress(pct, TranslateStep(step)), AppendLog);
                    success = true;
                }
                catch (Exception ex)
                {
                    lastActionFailed = true;
                    AppendLog("ERROR: " + ex.Message);
                    SetProgress(0, LocalizationService.Format("Status_InstallFailed", ex.Message));
                }
            });

            IsBusy = false;
            await RefreshEnvironmentAsync();
            CurrentStep = 3;

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, loc.GetString("Status_InstallSuccessRelaunch"));
                    service.LaunchAntigravity(dir, guard, AppendLog);
                    await Task.Delay(1200);
                    RequestClose?.Invoke();
                }
                else
                {
                    SetProgress(100, loc.GetString("Status_InstallSuccessDone"));
                }
            }
        }

        private async Task RunUninstallAsync()
        {
            IsBusy = true;
            lastActionFailed = false;
            LogText = "";
            CurrentStep = 2;

            string dir = InstallLocation;
            bool relaunch = RelaunchAfter;
            bool success = false;

            await Task.Run(() =>
            {
                try
                {
                    service.Uninstall(dir, (pct, step) => SetProgress(pct, TranslateStep(step)), AppendLog);
                    success = true;
                }
                catch (Exception ex)
                {
                    lastActionFailed = true;
                    AppendLog("ERROR: " + ex.Message);
                    SetProgress(0, LocalizationService.Format("Status_RestoreFailed", ex.Message));
                }
            });

            IsBusy = false;
            await RefreshEnvironmentAsync();
            CurrentStep = 3;

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, loc.GetString("Status_RestoreSuccessRelaunch"));
                    service.LaunchAntigravity(dir, false, AppendLog);
                    await Task.Delay(1200);
                    RequestClose?.Invoke();
                }
                else
                {
                    SetProgress(100, loc.GetString("Status_RestoreSuccessDone"));
                }
            }
        }

        private string TranslateStep(string step)
        {
            switch (step)
            {
                case "closing": return loc.GetString("Progress_Closing");
                case "extracting": return loc.GetString("Progress_Extracting");
                case "patching": return loc.GetString("Progress_Patching");
                case "guard": return loc.GetString("Progress_Guard");
                case "removing_guard": return loc.GetString("Progress_RemovingGuard");
                case "restoring": return loc.GetString("Progress_Restoring");
                default: return loc.GetString("Progress_Done");
            }
        }

        private void SetProgress(int pct, string msg)
        {
            RunOnUI(() =>
            {
                ProgressPercent = pct;
                StatusText = msg;
            });
        }

        private void AppendLog(string msg)
        {
            RunOnUI(() =>
            {
                LogText = logText + "[" + DateTime.Now.ToString("HH:mm:ss") + "] " + msg + Environment.NewLine;
            });
        }

        private static void RunOnUI(Action action)
        {
            var disp = Application.Current != null ? Application.Current.Dispatcher : null;
            if (disp == null || disp.CheckAccess()) action();
            else disp.Invoke(action);
        }

        private static SolidColorBrush BrushHex(string hex)
        {
            return (SolidColorBrush)(new BrushConverter().ConvertFrom(hex));
        }

        private void RaiseAllCommands()
        {
            BrowseFolderCommand.RaiseCanExecuteChanged();
            GoToEulaCommand.RaiseCanExecuteChanged();
            BackToConfigCommand.RaiseCanExecuteChanged();
            CancelCommand.RaiseCanExecuteChanged();
            AgreeAndInstallCommand.RaiseCanExecuteChanged();
            UninstallCommand.RaiseCanExecuteChanged();
        }

        private void NotifyAll() { OnPropertyChanged(string.Empty); }

        private bool SetField<T>(ref T field, T value, [CallerMemberName] string name = null)
        {
            if (Equals(field, value)) return false;
            field = value;
            OnPropertyChanged(name);
            return true;
        }

        private void OnPropertyChanged([CallerMemberName] string name = null)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
        }
    }
}
