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

        private bool isVi = true;
        private bool isBusy = false;
        private bool enableAutoGuard = true;
        private bool relaunchAfter = true;
        private bool isConsentAccepted = false;
        private bool isLogVisible = false;
        private int progressPercent = 0;
        private string statusText = "";
        private string logText = "";
        private EnvironmentStatus env = new EnvironmentStatus();

        public event PropertyChangedEventHandler PropertyChanged;
        public event Action RequestClose;
        public event Action<string, string> RequestShowDialog;

        public RelayCommand ToggleLanguageCommand { get; private set; }
        public RelayCommand ToggleLogCommand { get; private set; }
        public RelayCommand ToggleConsentCommand { get; private set; }
        public RelayCommand ViewTermsCommand { get; private set; }
        public AsyncRelayCommand InstallCommand { get; private set; }
        public AsyncRelayCommand UninstallCommand { get; private set; }

        public MainViewModel()
        {
            ToggleLanguageCommand = new RelayCommand(() => { IsVi = !IsVi; });
            ToggleLogCommand = new RelayCommand(() => { IsLogVisible = !IsLogVisible; });
            ToggleConsentCommand = new RelayCommand(() => { if (!IsBusy) IsConsentAccepted = !IsConsentAccepted; });
            ViewTermsCommand = new RelayCommand(ShowTerms);
            InstallCommand = new AsyncRelayCommand(RunInstallAsync, () => env.AntigravityFound && !IsBusy && IsConsentAccepted);
            UninstallCommand = new AsyncRelayCommand(RunUninstallAsync, () => env.AntigravityFound && !IsBusy);
        }

        public bool IsVi
        {
            get { return isVi; }
            set { if (SetField(ref isVi, value)) NotifyAllLocalized(); }
        }

        public bool IsBusy
        {
            get { return isBusy; }
            private set
            {
                if (SetField(ref isBusy, value))
                {
                    OnPropertyChanged("IsNotBusy");
                    InstallCommand.RaiseCanExecuteChanged();
                    UninstallCommand.RaiseCanExecuteChanged();
                }
            }
        }

        public bool IsNotBusy { get { return !isBusy; } }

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

        public bool IsConsentAccepted
        {
            get { return isConsentAccepted; }
            set
            {
                if (SetField(ref isConsentAccepted, value))
                    InstallCommand.RaiseCanExecuteChanged();
            }
        }

        public bool IsLogVisible
        {
            get { return isLogVisible; }
            set
            {
                if (SetField(ref isLogVisible, value))
                {
                    OnPropertyChanged("LogVisibility");
                    OnPropertyChanged("LogToggleLabel");
                }
            }
        }

        public Visibility LogVisibility { get { return isLogVisible ? Visibility.Visible : Visibility.Collapsed; } }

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

        // Localized UI Texts
        public string LangCode { get { return isVi ? "VI" : "EN"; } }
        public string SubtitleText { get { return isVi ? "Chibi Coding Companions cho Antigravity Desktop" : "Chibi Coding Companions for Antigravity Desktop"; } }
        public string AgTitle { get { return isVi ? "Ứng dụng Antigravity" : "Antigravity Desktop"; } }
        public string KlTitle { get { return isVi ? "Trạng thái KuroLab" : "KuroLab Theme Engine"; } }
        public string GuardTitle { get { return isVi ? "Giữ Theme sau Update" : "Update Auto-Guard"; } }
        public string OptGuardTitle { get { return isVi ? "Tự động giữ Custom Theme khi Antigravity cập nhật" : "Auto-preserve Custom Theme after Antigravity updates"; } }
        public string OptGuardSub { get { return isVi ? "Smart Launcher + Auto-Guard nhẹ · 0% RAM chạy ngầm" : "Lightweight Smart Launcher + Auto-Guard · 0% background RAM"; } }
        public string OptLaunchTitle { get { return isVi ? "Tự động mở lại Antigravity sau khi hoàn tất" : "Relaunch Antigravity automatically when finished"; } }
        public string ConsentText { get { return isVi ? "Tôi đồng ý điều khoản MIT & cho phép KuroLab sao lưu, tích hợp vào Antigravity." : "I agree to the MIT License & authorize KuroLab to back up and patch Antigravity."; } }
        public string DetailsLabel { get { return isVi ? "Chi tiết" : "Details"; } }
        public string InstallButtonLabel { get { return isVi ? (env.KuroLabInstalled ? "Cập nhật / Cài lại KuroLab" : "Cài đặt KuroLab ngay") : (env.KuroLabInstalled ? "Update / Reinstall KuroLab" : "Install KuroLab Now"); } }
        public string UninstallButtonLabel { get { return isVi ? "Khôi phục gốc" : "Restore Original"; } }
        public string LogToggleLabel { get { return isVi ? (isLogVisible ? "Ẩn nhật ký ▴" : "Nhật ký ▾") : (isLogVisible ? "Hide log ▴" : "Log ▾"); } }
        public string FooterText { get { return isVi ? "24 Chủ đề · 144 SVG · 0 KB MP3 · Thư mục lõi: %LOCALAPPDATA%\\KuroLab" : "24 Themes · 144 SVGs · 0 KB MP3 · Core path: %LOCALAPPDATA%\\KuroLab"; } }

        // Dynamic Status Values & Brushes
        public string AgValue
        {
            get
            {
                if (!env.AntigravityFound) return isVi ? "Chưa tìm thấy" : "Not Found";
                return string.IsNullOrEmpty(env.AntigravityVersion)
                    ? (isVi ? "Đã tìm thấy" : "Detected")
                    : (isVi ? "Đã tìm thấy (v" + env.AntigravityVersion + ")" : "Detected (v" + env.AntigravityVersion + ")");
            }
        }
        public SolidColorBrush AgBrush { get { return BrushHex(env.AntigravityFound ? "#34D399" : "#F87171"); } }

        public string KlValue { get { return env.KuroLabInstalled ? (isVi ? "Đang hoạt động" : "Installed & Active") : (isVi ? "Chưa cài đặt" : "Not Installed"); } }
        public SolidColorBrush KlBrush { get { return BrushHex(env.KuroLabInstalled ? "#38BDF8" : "#FBBF24"); } }

        public string GuardValue { get { return env.AutoGuardActive ? (isVi ? "Đang bật" : "Active") : (isVi ? "Chưa kích hoạt" : "Inactive"); } }
        public SolidColorBrush GuardTextBrush { get { return BrushHex(env.AutoGuardActive ? "#34D399" : "#94A3B8"); } }
        public SolidColorBrush GuardDotBrush { get { return BrushHex(env.AutoGuardActive ? "#34D399" : "#64748B"); } }

        public async Task InitializeAsync()
        {
            SetProgress(0, isVi ? "Đang kiểm tra Antigravity Desktop..." : "Inspecting Antigravity Desktop...");
            env = await Task.Run(() => service.InspectEnvironment());
            NotifyAllLocalized();
            InstallCommand.RaiseCanExecuteChanged();
            UninstallCommand.RaiseCanExecuteChanged();
            SetProgress(0, env.AntigravityFound
                ? (isVi ? "Sẵn sàng cài đặt KuroLab." : "Ready to install KuroLab.")
                : (isVi ? "Không tìm thấy Antigravity tại %LOCALAPPDATA%\\Programs\\antigravity." : "Antigravity not found in %LOCALAPPDATA%\\Programs\\antigravity."));
        }

        private async Task RunInstallAsync()
        {
            IsBusy = true;
            LogText = "";
            bool guard = EnableAutoGuard;
            bool relaunch = RelaunchAfter;
            bool success = false;

            await Task.Run(() =>
            {
                try
                {
                    service.Install(guard, (pct, step) => SetProgress(pct, TranslateStep(step)), AppendLog);
                    success = true;
                }
                catch (Exception ex)
                {
                    AppendLog("ERROR: " + ex.Message);
                    RunOnUI(() => IsLogVisible = true);
                    SetProgress(0, isVi ? "Cài đặt thất bại. Xem chi tiết nhật ký bên dưới." : "Installation failed. See log below.");
                }
            });

            IsBusy = false;
            await InitializeAsync();

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, isVi ? "Thành công! Đang mở Antigravity và tự đóng..." : "Success! Launching Antigravity and closing...");
                    service.LaunchAntigravity(guard, AppendLog);
                    await Task.Delay(1200);
                    RequestClose?.Invoke();
                }
                else
                {
                    SetProgress(100, isVi ? "Thành công! Mở Settings -> Custom theme để trải nghiệm." : "Success! Open Settings -> Custom theme to enjoy.");
                }
            }
        }

        private async Task RunUninstallAsync()
        {
            IsBusy = true;
            LogText = "";
            bool relaunch = RelaunchAfter;
            bool success = false;

            await Task.Run(() =>
            {
                try
                {
                    service.Uninstall((pct, step) => SetProgress(pct, TranslateStep(step)), AppendLog);
                    success = true;
                }
                catch (Exception ex)
                {
                    AppendLog("ERROR: " + ex.Message);
                    RunOnUI(() => IsLogVisible = true);
                    SetProgress(0, isVi ? "Khôi phục thất bại. Xem chi tiết nhật ký bên dưới." : "Restore failed. See log below.");
                }
            });

            IsBusy = false;
            await InitializeAsync();

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, isVi ? "Đã khôi phục gốc! Đang mở Antigravity và tự đóng..." : "Restored! Launching Antigravity and closing...");
                    service.LaunchAntigravity(false, AppendLog);
                    await Task.Delay(1200);
                    RequestClose?.Invoke();
                }
                else
                {
                    SetProgress(100, isVi ? "Đã gỡ KuroLab và khôi phục giao diện gốc." : "KuroLab removed and original UI restored.");
                }
            }
        }

        private string TranslateStep(string step)
        {
            switch (step)
            {
                case "closing": return isVi ? "Đang đóng Antigravity an toàn..." : "Closing Antigravity safely...";
                case "extracting": return isVi ? "Đang giải nén lõi KuroLab..." : "Extracting KuroLab core...";
                case "patching": return isVi ? "Đang tích hợp Custom Theme vào Antigravity..." : "Integrating Custom Theme into Antigravity...";
                case "guard": return isVi ? "Đang kích hoạt Auto-Guard giữ Theme sau Update..." : "Enabling Auto-Guard for Antigravity updates...";
                case "removing_guard": return isVi ? "Đang gỡ Auto-Guard & khôi phục shortcut..." : "Removing Auto-Guard & restoring shortcuts...";
                case "restoring": return isVi ? "Đang khôi phục app.asar nguyên bản..." : "Restoring original app.asar...";
                default: return isVi ? "Hoàn tất!" : "Done!";
            }
        }

        private void ShowTerms()
        {
            string title = isVi ? "Điều khoản & Quyền cài đặt — KuroLab v1.0" : "License & Permissions — KuroLab v1.0";
            string msg = isVi
                ? "KuroLab v1.0 (Giấy phép mã nguồn mở MIT):\n\n" +
                  "1. Tự động sao lưu tệp app.asar gốc sang app.asar.bak trước khi tích hợp Custom Theme.\n" +
                  "2. Lưu tệp lõi tại %LOCALAPPDATA%\\KuroLab và (nếu bật Auto-Guard) tạo tác vụ nhẹ giữ Theme sau khi Antigravity cập nhật (0% RAM chạy ngầm).\n" +
                  "3. Không thu thập dữ liệu cá nhân, không kết nối mạng ngầm. Bạn có thể bấm 'Khôi phục gốc' bất cứ lúc nào để gỡ sạch 100%."
                : "KuroLab v1.0 (Open-Source MIT License):\n\n" +
                  "1. Automatically backs up the original app.asar to app.asar.bak before integrating Custom Theme.\n" +
                  "2. Stores core files in %LOCALAPPDATA%\\KuroLab and (if Auto-Guard is enabled) registers a lightweight task to preserve Theme after Antigravity updates (0% background RAM).\n" +
                  "3. Zero telemetry, zero hidden network calls. Click 'Restore Original' anytime for a 100% clean revert.";
            RequestShowDialog?.Invoke(title, msg);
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

        private void NotifyAllLocalized()
        {
            OnPropertyChanged(string.Empty);
        }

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
