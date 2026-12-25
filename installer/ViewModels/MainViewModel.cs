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

            ToggleLanguageCommand = new RelayCommand(() => { IsVi = !IsVi; });
            BrowseFolderCommand = new RelayCommand(BrowseFolder, () => !IsBusy);
            GoToEulaCommand = new RelayCommand(() => { CurrentStep = 1; }, () => env.AntigravityFound && !IsBusy);
            BackToConfigCommand = new RelayCommand(() => { CurrentStep = 0; }, () => !IsBusy);
            CancelCommand = new RelayCommand(() => { if (!IsBusy) RequestClose?.Invoke(); }, () => !IsBusy);
            AgreeAndInstallCommand = new AsyncRelayCommand(RunInstallAsync, () => env.AntigravityFound && !IsBusy);
            UninstallCommand = new AsyncRelayCommand(RunUninstallAsync, () => env.AntigravityFound && !IsBusy);
        }

        public bool IsVi
        {
            get { return isVi; }
            set { if (SetField(ref isVi, value)) NotifyAll(); }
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

        // Localized Labels
        public string LangCode { get { return isVi ? "VI" : "EN"; } }

        public string StepTitle
        {
            get
            {
                switch (currentStep)
                {
                    case 0: return isVi ? "Cấu hình cài đặt" : "Start Configuration";
                    case 1: return isVi ? "Điều khoản sử dụng" : "End User License Agreement";
                    case 2: return isVi ? "Đang cài đặt KuroLab..." : "Installing KuroLab...";
                    default: return lastActionFailed
                        ? (isVi ? "Có lỗi xảy ra" : "Operation Failed")
                        : (isVi ? "Cài đặt hoàn tất!" : "Installation Complete!");
                }
            }
        }

        public string VersionLabel { get { return isVi ? "Phiên bản:" : "Version:"; } }
        public string VersionValue { get { return "KuroLab v1.0"; } }
        public string LocationLabel { get { return isVi ? "Thư mục cài đặt Antigravity:" : "Antigravity Location:"; } }
        public string BrowseLabel { get { return isVi ? "Chọn..." : "Browse"; } }
        public string OptGuardTitle { get { return isVi ? "Tự động giữ Custom Theme khi Antigravity cập nhật" : "Auto-preserve Custom Theme after Antigravity updates"; } }
        public string OptGuardSub { get { return isVi ? "Smart Launcher + Auto-Guard nhẹ · 0% RAM chạy ngầm" : "Lightweight Smart Launcher + Auto-Guard · 0% background RAM"; } }
        public string OptLaunchTitle { get { return isVi ? "Tự động mở lại Antigravity sau khi hoàn tất" : "Relaunch Antigravity automatically when finished"; } }

        public string EulaHint { get { return isVi ? "Vui lòng đọc kỹ điều khoản bên dưới, sau đó bấm \"Đồng ý & Cài đặt\"." : "Please read the agreement below, then click \"Agree and Install\"."; } }
        public string EulaFullText
        {
            get
            {
                return isVi
                    ? "THỎA THUẬN SỬ DỤNG & QUYỀN CÀI ĐẶT KUROLAB (MIT LICENSE)\n" +
                      "============================================================\n\n" +
                      "1. PHẠM VI TÍCH HỢP\n" +
                      "KuroLab v1.0 là bộ giao diện Chibi & âm thanh Web Audio (0 KB MP3) dành cho Google Antigravity Desktop. " +
                      "Trình cài đặt sẽ tích hợp mục 'Custom theme' trực tiếp vào bảng Settings gốc của Antigravity tại thư mục bạn đã xác nhận.\n\n" +
                      "2. SAO LƯU & KHÔI PHỤC AN TOÀN\n" +
                      "Trước khi áp dụng bất kỳ thay đổi nào lên tệp resources\\app.asar, trình cài đặt luôn tự động sao lưu tệp gốc sang resources\\app.asar.bak. " +
                      "Bạn có thể bấm 'Khôi phục gốc' bất cứ lúc nào để đưa Antigravity trở về nguyên bản 100%.\n\n" +
                      "3. THƯ MỤC LÕI & AUTO-GUARD\n" +
                      "Các tệp lõi của KuroLab được lưu gọn trong %LOCALAPPDATA%\\KuroLab. " +
                      "Nếu bạn bật Auto-Guard, trình cài đặt tạo một tác vụ nhẹ kiểm tra bản cập nhật Antigravity khi mở ứng dụng hoặc đăng nhập Windows (0% RAM chạy ngầm).\n\n" +
                      "4. QUYỀN RIÊNG TƯ & BẢN QUYỀN (MIT)\n" +
                      "KuroLab hoàn toàn miễn phí, mã nguồn mở theo giấy phép MIT, không thu thập dữ liệu cá nhân, không gửi telemetry và không chạy dịch vụ ngầm."
                    : "KUROLAB END USER LICENSE AGREEMENT (MIT LICENSE)\n" +
                      "============================================================\n\n" +
                      "1. INTEGRATION SCOPE\n" +
                      "KuroLab v1.0 is a Chibi theme & procedural Web Audio (0 KB MP3) companion suite for Google Antigravity Desktop. " +
                      "This installer adds the 'Custom theme' panel inside Antigravity's native Settings at the location you confirmed.\n\n" +
                      "2. SAFE BACKUP & FULL RESTORE\n" +
                      "Before modifying resources\\app.asar, the installer automatically creates an untouched backup at resources\\app.asar.bak. " +
                      "You can click 'Restore Original' anytime to revert Antigravity 100% back to its native state.\n\n" +
                      "3. CORE STORAGE & AUTO-GUARD\n" +
                      "Core assets are stored cleanly in %LOCALAPPDATA%\\KuroLab. " +
                      "If Auto-Guard is enabled, a lightweight launcher & logon check automatically re-applies Custom Theme after Antigravity updates (0% background RAM).\n\n" +
                      "4. PRIVACY & OPEN-SOURCE LICENSE (MIT)\n" +
                      "KuroLab is free and open-source under the MIT License. It collects zero telemetry, makes zero hidden network calls, and runs no background daemon.";
            }
        }

        public string RestoreLabel { get { return isVi ? "Khôi phục gốc" : "Restore Original"; } }
        public string CancelLabel { get { return isVi ? "Hủy" : "Cancel"; } }
        public string ContinueLabel { get { return isVi ? "Tiếp tục" : "Continue"; } }
        public string BackLabel { get { return isVi ? "Quay lại" : "Back"; } }
        public string DisagreeLabel { get { return isVi ? "Từ chối" : "Disagree"; } }
        public string AgreeInstallLabel { get { return isVi ? "Đồng ý & Cài đặt" : "Agree and Install"; } }
        public string FinishLabel { get { return isVi ? "Hoàn tất" : "Finish"; } }

        public string AgBadgeText
        {
            get
            {
                if (!env.AntigravityFound) return isVi ? "Không tìm thấy Antigravity.exe tại thư mục này" : "Antigravity.exe not found in this folder";
                string ver = string.IsNullOrEmpty(env.AntigravityVersion) ? "" : " v" + env.AntigravityVersion;
                string kl = env.KuroLabInstalled ? (isVi ? " · KuroLab đang bật" : " · KuroLab active") : "";
                return (isVi ? "Đã tìm thấy Antigravity" : "Detected Antigravity") + ver + kl;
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
                    SetProgress(0, isVi ? "Cài đặt thất bại: " + ex.Message : "Installation failed: " + ex.Message);
                }
            });

            IsBusy = false;
            await RefreshEnvironmentAsync();
            CurrentStep = 3;

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, isVi ? "Thành công! Đang mở Antigravity và tự đóng..." : "Success! Launching Antigravity and closing...");
                    service.LaunchAntigravity(dir, guard, AppendLog);
                    await Task.Delay(1200);
                    RequestClose?.Invoke();
                }
                else
                {
                    SetProgress(100, isVi ? "Thành công! Mở Antigravity → Settings → Custom theme." : "Success! Open Antigravity → Settings → Custom theme.");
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
                    SetProgress(0, isVi ? "Khôi phục thất bại: " + ex.Message : "Restore failed: " + ex.Message);
                }
            });

            IsBusy = false;
            await RefreshEnvironmentAsync();
            CurrentStep = 3;

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, isVi ? "Đã khôi phục gốc! Đang mở Antigravity và tự đóng..." : "Restored! Launching Antigravity and closing...");
                    service.LaunchAntigravity(dir, false, AppendLog);
                    await Task.Delay(1200);
                    RequestClose?.Invoke();
                }
                else
                {
                    SetProgress(100, isVi ? "Đã gỡ KuroLab và khôi phục giao diện gốc 100%." : "KuroLab removed and original UI restored 100%.");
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
