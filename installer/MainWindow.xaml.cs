using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Input;
using System.Windows.Media;

namespace KuroLabSetup
{
    public partial class MainWindow : Window
    {
        private readonly string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        private string AgDir { get { return Path.Combine(localAppData, "Programs", "antigravity"); } }
        private string AgExe { get { return Path.Combine(AgDir, "Antigravity.exe"); } }
        private string AgResources { get { return Path.Combine(AgDir, "resources"); } }
        private string KuroDir { get { return Path.Combine(localAppData, "KuroLab"); } }
        private string KuroBundle { get { return Path.Combine(KuroDir, "clean_bundle.js"); } }
        private string KuroRepack { get { return Path.Combine(KuroDir, "repack_asar.js"); } }
        private string KuroLauncherVbs { get { return Path.Combine(KuroDir, "KuroLab-Launcher.vbs"); } }
        private string KuroGuardVbs { get { return Path.Combine(KuroDir, "KuroLab-Guard.vbs"); } }
        private string ShortcutsLog { get { return Path.Combine(KuroDir, "wrapped_shortcuts.txt"); } }
        private const string TaskName = "KuroLabAutoGuard";

        private bool isVi = true;
        private bool isBusy = false;
        private bool agFound = false;
        private string agVersion = "";
        private bool klInstalled = false;
        private bool guardActive = false;

        public MainWindow()
        {
            InitializeComponent();
            ApplyLanguage();
            Loaded += async (s, e) => await RefreshStatusAsync();
        }

        private void DragHeader_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            if (e.ButtonState == MouseButtonState.Pressed) DragMove();
        }

        private void BtnMin_Click(object sender, RoutedEventArgs e) { WindowState = WindowState.Minimized; }
        private void BtnClose_Click(object sender, RoutedEventArgs e) { if (!isBusy) Close(); }
        private void BtnLang_Click(object sender, RoutedEventArgs e) { isVi = !isVi; ApplyLanguage(); }
        private void ChkConsent_Changed(object sender, RoutedEventArgs e) { UpdateStatusLabels(); }
        private void LblConsent_MouseLeftButtonUp(object sender, MouseButtonEventArgs e)
        {
            if (!isBusy) chkConsent.IsChecked = chkConsent.IsChecked != true;
        }

        private void BtnToggleLog_Click(object sender, RoutedEventArgs e)
        {
            bool show = logPanel.Visibility != Visibility.Visible;
            logPanel.Visibility = show ? Visibility.Visible : Visibility.Collapsed;
            UpdateLogToggleText();
        }

        private void BtnViewTerms_Click(object sender, RoutedEventArgs e)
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
            MessageBox.Show(this, msg, title, MessageBoxButton.OK, MessageBoxImage.Information);
        }

        private async void BtnInstall_Click(object sender, RoutedEventArgs e) { await RunInstallAsync(); }
        private async void BtnUninstall_Click(object sender, RoutedEventArgs e) { await RunUninstallAsync(); }

        private void UpdateLogToggleText()
        {
            bool shown = logPanel.Visibility == Visibility.Visible;
            btnToggleLog.Content = isVi
                ? (shown ? "Ẩn nhật ký ▴" : "Nhật ký ▾")
                : (shown ? "Hide log ▴" : "Log ▾");
        }

        private void ApplyLanguage()
        {
            btnLang.Content = isVi ? "VI" : "EN";
            lblSubtitle.Text = isVi
                ? "Chibi Coding Companions cho Antigravity Desktop"
                : "Chibi Coding Companions for Antigravity Desktop";
            lblAgTitle.Text = isVi ? "Ứng dụng Antigravity" : "Antigravity Desktop";
            lblKlTitle.Text = isVi ? "Trạng thái KuroLab" : "KuroLab Theme Engine";
            lblGuardTitle.Text = isVi ? "Giữ Theme sau Update" : "Update Auto-Guard";
            lblOptGuard.Text = isVi
                ? "Tự động giữ Custom Theme khi Antigravity cập nhật"
                : "Auto-preserve Custom Theme after Antigravity updates";
            lblOptGuardSub.Text = isVi
                ? "Smart Launcher + Auto-Guard nhẹ · 0% RAM chạy ngầm"
                : "Lightweight Smart Launcher + Auto-Guard · 0% background RAM";
            lblOptLaunch.Text = isVi
                ? "Tự động mở lại Antigravity sau khi hoàn tất"
                : "Relaunch Antigravity automatically when finished";
            lblConsent.Text = isVi
                ? "Tôi đồng ý điều khoản MIT & cho phép KuroLab sao lưu, tích hợp vào Antigravity."
                : "I agree to the MIT License & authorize KuroLab to back up and patch Antigravity.";
            btnViewTerms.Content = isVi ? "Chi tiết" : "Details";
            btnInstall.Content = isVi
                ? (klInstalled ? "Cập nhật / Cài lại KuroLab" : "Cài đặt KuroLab ngay")
                : (klInstalled ? "Update / Reinstall KuroLab" : "Install KuroLab Now");
            btnUninstall.Content = isVi ? "Khôi phục gốc" : "Restore Original";
            lblFooter.Text = isVi
                ? "24 Chủ đề · 144 SVG · 0 KB MP3 · Thư mục lõi: %LOCALAPPDATA%\\KuroLab"
                : "24 Themes · 144 SVGs · 0 KB MP3 · Core path: %LOCALAPPDATA%\\KuroLab";
            UpdateLogToggleText();
            UpdateStatusLabels();
        }

        private static SolidColorBrush BrushHex(string hex)
        {
            return (SolidColorBrush)(new BrushConverter().ConvertFrom(hex));
        }

        private void UpdateStatusLabels()
        {
            if (agFound)
            {
                lblAgVal.Text = string.IsNullOrEmpty(agVersion)
                    ? (isVi ? "Đã tìm thấy" : "Detected")
                    : (isVi ? "Đã tìm thấy (v" + agVersion + ")" : "Detected (v" + agVersion + ")");
                lblAgVal.Foreground = BrushHex("#34D399");
                dotAg.Fill = BrushHex("#34D399");
            }
            else
            {
                lblAgVal.Text = isVi ? "Chưa tìm thấy" : "Not Found";
                lblAgVal.Foreground = BrushHex("#F87171");
                dotAg.Fill = BrushHex("#F87171");
            }

            if (klInstalled)
            {
                lblKlVal.Text = isVi ? "Đang hoạt động" : "Installed & Active";
                lblKlVal.Foreground = BrushHex("#38BDF8");
                dotKl.Fill = BrushHex("#38BDF8");
            }
            else
            {
                lblKlVal.Text = isVi ? "Chưa cài đặt" : "Not Installed";
                lblKlVal.Foreground = BrushHex("#FBBF24");
                dotKl.Fill = BrushHex("#FBBF24");
            }

            if (guardActive)
            {
                lblGuardVal.Text = isVi ? "Đang bật" : "Active";
                lblGuardVal.Foreground = BrushHex("#34D399");
                dotGuard.Fill = BrushHex("#34D399");
            }
            else
            {
                lblGuardVal.Text = isVi ? "Chưa kích hoạt" : "Inactive";
                lblGuardVal.Foreground = BrushHex("#94A3B8");
                dotGuard.Fill = BrushHex("#64748B");
            }

            btnInstall.IsEnabled = agFound && !isBusy && (chkConsent.IsChecked == true);
            btnUninstall.IsEnabled = agFound && !isBusy;
        }

        private void UI(Action action)
        {
            if (Dispatcher.CheckAccess()) action();
            else Dispatcher.Invoke(action);
        }

        private void Log(string msg)
        {
            UI(() =>
            {
                txtLog.AppendText("[" + DateTime.Now.ToString("HH:mm:ss") + "] " + msg + Environment.NewLine);
                txtLog.ScrollToEnd();
            });
        }

        private void SetProgress(int pct, string status)
        {
            UI(() =>
            {
                int clamped = Math.Max(0, Math.Min(100, pct));
                double maxW = progressTrack.ActualWidth > 0 ? progressTrack.ActualWidth : 464;
                progressFill.Width = maxW * clamped / 100.0;
                lblPercent.Text = clamped + "%";
                lblStatus.Text = status;
            });
        }

        private void SetBusy(bool busy)
        {
            UI(() =>
            {
                isBusy = busy;
                btnInstall.IsEnabled = !busy && agFound && (chkConsent.IsChecked == true);
                btnUninstall.IsEnabled = !busy && agFound;
                chkAutoGuard.IsEnabled = !busy;
                chkRelaunch.IsEnabled = !busy;
                chkConsent.IsEnabled = !busy;
            });
        }

        private async Task RefreshStatusAsync()
        {
            SetProgress(0, isVi ? "Đang kiểm tra Antigravity Desktop..." : "Inspecting Antigravity Desktop...");
            await Task.Run(() =>
            {
                agFound = File.Exists(AgExe) && File.Exists(Path.Combine(AgResources, "app.asar"));
                guardActive = CheckScheduledTaskExists() || File.Exists(KuroLauncherVbs);
                agVersion = "";
                klInstalled = false;

                if (agFound)
                {
                    try
                    {
                        string tempRepack = Path.Combine(Path.GetTempPath(), "kurolab_status_check.js");
                        ExtractResourceText("repack_asar.js", tempRepack);
                        string output;
                        int code = RunNodeScript(tempRepack, "--status", out output);
                        try { File.Delete(tempRepack); } catch { }
                        if (code == 0 && !string.IsNullOrWhiteSpace(output))
                        {
                            klInstalled = output.Contains("\"installed\":true");
                            agVersion = ExtractJsonString(output, "antigravityVersion");
                        }
                    }
                    catch { }
                }
            });

            ApplyLanguage();
            SetProgress(0, agFound
                ? (isVi ? "Sẵn sàng cài đặt KuroLab." : "Ready to install KuroLab.")
                : (isVi ? "Không tìm thấy Antigravity tại %LOCALAPPDATA%\\Programs\\antigravity." : "Antigravity not found in %LOCALAPPDATA%\\Programs\\antigravity."));
        }

        private async Task RunInstallAsync()
        {
            if (!agFound || isBusy) return;
            SetBusy(true);
            UI(() => txtLog.Clear());

            bool enableGuard = chkAutoGuard.IsChecked == true;
            bool relaunch = chkRelaunch.IsChecked == true;
            bool success = false;

            await Task.Run(() =>
            {
                try
                {
                    SetProgress(18, isVi ? "Đang đóng Antigravity an toàn..." : "Closing Antigravity safely...");
                    CloseAntigravityProcesses();

                    SetProgress(38, isVi ? "Đang giải nén lõi KuroLab..." : "Extracting KuroLab core...");
                    Directory.CreateDirectory(KuroDir);
                    ExtractGzipResource("clean_bundle.js.gz", KuroBundle);
                    ExtractResourceText("repack_asar.js", KuroRepack);
                    Log("Extracted core bundle to " + KuroDir);

                    SetProgress(65, isVi ? "Đang tích hợp Custom Theme vào Antigravity..." : "Integrating Custom Theme into Antigravity...");
                    string output;
                    int code = RunNodeScript(KuroRepack, "--install --bundle \"" + KuroBundle + "\"", out output);
                    if (!string.IsNullOrWhiteSpace(output)) Log(output.Trim());
                    if (code != 0) throw new Exception("Repack failed (exit code " + code + ").");

                    if (enableGuard)
                    {
                        SetProgress(86, isVi ? "Đang kích hoạt Auto-Guard giữ Theme sau Update..." : "Enabling Auto-Guard for Antigravity updates...");
                        SetupAutoGuard();
                    }
                    else
                    {
                        RemoveAutoGuard();
                    }

                    SetProgress(100, isVi ? "Hoàn tất! Đã cài đặt KuroLab thành công." : "Done! KuroLab installed successfully.");
                    success = true;
                }
                catch (Exception ex)
                {
                    Log("ERROR: " + ex.Message);
                    UI(() => { logPanel.Visibility = Visibility.Visible; UpdateLogToggleText(); });
                    SetProgress(0, isVi ? "Cài đặt thất bại. Xem chi tiết nhật ký bên dưới." : "Installation failed. See log below.");
                }
            });

            SetBusy(false);
            await RefreshStatusAsync();

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, isVi ? "Thành công! Đang mở Antigravity và tự đóng..." : "Success! Launching Antigravity and closing...");
                    LaunchAntigravity(enableGuard);
                    await Task.Delay(1200);
                    Close();
                }
                else
                {
                    SetProgress(100, isVi ? "Thành công! Mở Settings -> Custom theme để trải nghiệm." : "Success! Open Settings -> Custom theme to enjoy.");
                }
            }
        }

        private async Task RunUninstallAsync()
        {
            if (!agFound || isBusy) return;
            SetBusy(true);
            UI(() => txtLog.Clear());

            bool relaunch = chkRelaunch.IsChecked == true;
            bool success = false;

            await Task.Run(() =>
            {
                try
                {
                    SetProgress(20, isVi ? "Đang đóng Antigravity an toàn..." : "Closing Antigravity safely...");
                    CloseAntigravityProcesses();

                    SetProgress(50, isVi ? "Đang gỡ Auto-Guard & khôi phục shortcut..." : "Removing Auto-Guard & restoring shortcuts...");
                    RemoveAutoGuard();

                    SetProgress(78, isVi ? "Đang khôi phục app.asar nguyên bản..." : "Restoring original app.asar...");
                    string tempRepack = Path.Combine(Path.GetTempPath(), "kurolab_uninstall.js");
                    ExtractResourceText("repack_asar.js", tempRepack);
                    string output;
                    int code = RunNodeScript(tempRepack, "--uninstall", out output);
                    try { File.Delete(tempRepack); } catch { }
                    if (!string.IsNullOrWhiteSpace(output)) Log(output.Trim());
                    if (code != 0) throw new Exception("Restore failed (exit code " + code + ").");

                    try { if (Directory.Exists(KuroDir)) Directory.Delete(KuroDir, true); } catch { }

                    SetProgress(100, isVi ? "Đã khôi phục Antigravity nguyên bản 100%." : "Restored Antigravity to 100% original state.");
                    success = true;
                }
                catch (Exception ex)
                {
                    Log("ERROR: " + ex.Message);
                    UI(() => { logPanel.Visibility = Visibility.Visible; UpdateLogToggleText(); });
                    SetProgress(0, isVi ? "Khôi phục thất bại. Xem chi tiết nhật ký bên dưới." : "Restore failed. See log below.");
                }
            });

            SetBusy(false);
            await RefreshStatusAsync();

            if (success)
            {
                if (relaunch)
                {
                    SetProgress(100, isVi ? "Đã khôi phục gốc! Đang mở Antigravity và tự đóng..." : "Restored! Launching Antigravity and closing...");
                    LaunchAntigravity(false);
                    await Task.Delay(1200);
                    Close();
                }
                else
                {
                    SetProgress(100, isVi ? "Đã gỡ KuroLab và khôi phục giao diện gốc." : "KuroLab removed and original UI restored.");
                }
            }
        }

        private void CloseAntigravityProcesses()
        {
            Process[] procs = Process.GetProcessesByName("Antigravity");
            if (procs.Length == 0) return;
            Log("Closing " + procs.Length + " running Antigravity process(es)...");
            foreach (var p in procs) { try { p.CloseMainWindow(); } catch { } }
            Thread.Sleep(1500);
            foreach (var p in Process.GetProcessesByName("Antigravity")) { try { if (!p.HasExited) p.Kill(); } catch { } }
            Thread.Sleep(600);
        }

        private void LaunchAntigravity(bool viaGuard)
        {
            try
            {
                if (viaGuard && File.Exists(KuroLauncherVbs))
                    Process.Start(new ProcessStartInfo("wscript.exe", "\"" + KuroLauncherVbs + "\"") { UseShellExecute = true });
                else if (File.Exists(AgExe))
                    Process.Start(new ProcessStartInfo(AgExe) { UseShellExecute = true });
            }
            catch (Exception ex) { Log("Launch warning: " + ex.Message); }
        }

        private void SetupAutoGuard()
        {
            string launcherVbs =
                "Set sh = CreateObject(\"WScript.Shell\")\r\n" +
                "Set env = sh.Environment(\"Process\")\r\n" +
                "env(\"ELECTRON_RUN_AS_NODE\") = \"1\"\r\n" +
                "agExe = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\Programs\\antigravity\\Antigravity.exe\")\r\n" +
                "repackJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\repack_asar.js\")\r\n" +
                "bundleJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\clean_bundle.js\")\r\n" +
                "sh.Run \"\"\"\" & agExe & \"\"\" \"\"\" & repackJs & \"\"\" --guard --bundle \"\"\" & bundleJs & \"\"\"\", 0, True\r\n" +
                "env.Remove \"ELECTRON_RUN_AS_NODE\"\r\n" +
                "args = \"\"\r\n" +
                "For i = 0 To WScript.Arguments.Count - 1\r\n" +
                "  args = args & \" \"\"\" & WScript.Arguments(i) & \"\"\"\"\r\n" +
                "Next\r\n" +
                "sh.Run \"\"\"\" & agExe & \"\"\"\" & args, 1, False\r\n";
            File.WriteAllText(KuroLauncherVbs, launcherVbs, Encoding.ASCII);

            string guardVbs =
                "Set sh = CreateObject(\"WScript.Shell\")\r\n" +
                "Set wmi = GetObject(\"winmgmts:\\\\.\\root\\cimv2\")\r\n" +
                "Set procs = wmi.ExecQuery(\"Select * from Win32_Process Where Name = 'Antigravity.exe'\")\r\n" +
                "If procs.Count = 0 Then\r\n" +
                "  Set env = sh.Environment(\"Process\")\r\n" +
                "  env(\"ELECTRON_RUN_AS_NODE\") = \"1\"\r\n" +
                "  agExe = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\Programs\\antigravity\\Antigravity.exe\")\r\n" +
                "  repackJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\repack_asar.js\")\r\n" +
                "  bundleJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\clean_bundle.js\")\r\n" +
                "  sh.Run \"\"\"\" & agExe & \"\"\" \"\"\" & repackJs & \"\"\" --guard --bundle \"\"\" & bundleJs & \"\"\"\", 0, True\r\n" +
                "End If\r\n";
            File.WriteAllText(KuroGuardVbs, guardVbs, Encoding.ASCII);

            string schOut;
            int schCode = RunHidden("schtasks.exe", "/Create /F /SC ONLOGON /TN \"" + TaskName + "\" /TR \"wscript.exe \\\"" + KuroGuardVbs + "\\\"\"", out schOut);
            Log(schCode == 0 ? "Registered Auto-Guard logon task." : "Logon task note: " + schOut.Trim());
            WrapShortcuts();
        }

        private void RemoveAutoGuard()
        {
            string schOut;
            RunHidden("schtasks.exe", "/Delete /F /TN \"" + TaskName + "\"", out schOut);
            RestoreShortcuts();
            try { if (File.Exists(KuroLauncherVbs)) File.Delete(KuroLauncherVbs); } catch { }
            try { if (File.Exists(KuroGuardVbs)) File.Delete(KuroGuardVbs); } catch { }
            Log("Auto-Guard removed.");
        }

        private bool CheckScheduledTaskExists()
        {
            string outText;
            return RunHidden("schtasks.exe", "/Query /TN \"" + TaskName + "\"", out outText) == 0;
        }

        private void WrapShortcuts()
        {
            try
            {
                var candidates = new List<string>();
                CollectShortcuts(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), candidates);
                CollectShortcuts(Environment.GetFolderPath(Environment.SpecialFolder.Programs), candidates);

                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                object shell = Activator.CreateInstance(shellType);
                var wrapped = new List<string>();

                foreach (string lnkPath in candidates)
                {
                    try
                    {
                        dynamic sc = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnkPath });
                        string target = (sc.TargetPath ?? "").ToString();
                        if (target.Equals(AgExe, StringComparison.OrdinalIgnoreCase))
                        {
                            sc.TargetPath = Path.Combine(Environment.SystemDirectory, "wscript.exe");
                            sc.Arguments = "\"" + KuroLauncherVbs + "\"";
                            sc.WorkingDirectory = AgDir;
                            sc.IconLocation = AgExe + ",0";
                            sc.Save();
                            wrapped.Add(lnkPath);
                        }
                    }
                    catch { }
                }
                if (wrapped.Count > 0)
                {
                    File.WriteAllLines(ShortcutsLog, wrapped.ToArray(), Encoding.UTF8);
                    Log("Wrapped " + wrapped.Count + " Antigravity shortcut(s).");
                }
            }
            catch (Exception ex) { Log("Shortcut note: " + ex.Message); }
        }

        private void RestoreShortcuts()
        {
            try
            {
                var paths = new List<string>();
                if (File.Exists(ShortcutsLog)) paths.AddRange(File.ReadAllLines(ShortcutsLog, Encoding.UTF8));
                else
                {
                    CollectShortcuts(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), paths);
                    CollectShortcuts(Environment.GetFolderPath(Environment.SpecialFolder.Programs), paths);
                }

                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                object shell = Activator.CreateInstance(shellType);
                int restored = 0;

                foreach (string lnkPath in paths)
                {
                    if (!File.Exists(lnkPath)) continue;
                    try
                    {
                        dynamic sc = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { lnkPath });
                        string args = (sc.Arguments ?? "").ToString();
                        if (args.IndexOf("KuroLab-Launcher.vbs", StringComparison.OrdinalIgnoreCase) >= 0)
                        {
                            sc.TargetPath = AgExe;
                            sc.Arguments = "";
                            sc.WorkingDirectory = AgDir;
                            sc.IconLocation = AgExe + ",0";
                            sc.Save();
                            restored++;
                        }
                    }
                    catch { }
                }
                try { if (File.Exists(ShortcutsLog)) File.Delete(ShortcutsLog); } catch { }
                if (restored > 0) Log("Restored " + restored + " original shortcut(s).");
            }
            catch { }
        }

        private void CollectShortcuts(string dir, List<string> results)
        {
            if (string.IsNullOrEmpty(dir) || !Directory.Exists(dir)) return;
            try { results.AddRange(Directory.GetFiles(dir, "*Antigravity*.lnk", SearchOption.AllDirectories)); } catch { }
        }

        private int RunNodeScript(string scriptPath, string extraArgs, out string output)
        {
            var psi = new ProcessStartInfo
            {
                FileName = AgExe,
                Arguments = "\"" + scriptPath + "\" " + extraArgs,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                StandardOutputEncoding = Encoding.UTF8,
                StandardErrorEncoding = Encoding.UTF8
            };
            psi.EnvironmentVariables["ELECTRON_RUN_AS_NODE"] = "1";
            using (Process p = Process.Start(psi))
            {
                string stdout = p.StandardOutput.ReadToEnd();
                string stderr = p.StandardError.ReadToEnd();
                p.WaitForExit();
                output = (stdout + "\n" + stderr).Trim();
                return p.ExitCode;
            }
        }

        private int RunHidden(string exe, string args, out string output)
        {
            var psi = new ProcessStartInfo
            {
                FileName = exe,
                Arguments = args,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            using (Process p = Process.Start(psi))
            {
                string stdout = p.StandardOutput.ReadToEnd();
                string stderr = p.StandardError.ReadToEnd();
                p.WaitForExit();
                output = (stdout + "\n" + stderr).Trim();
                return p.ExitCode;
            }
        }

        private void ExtractResourceText(string resourceName, string destPath)
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resourceName))
            {
                if (s == null) throw new Exception("Missing resource: " + resourceName);
                using (FileStream fs = File.Create(destPath)) s.CopyTo(fs);
            }
        }

        private void ExtractGzipResource(string resourceName, string destPath)
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resourceName))
            {
                if (s == null) throw new Exception("Missing resource: " + resourceName);
                using (GZipStream gz = new GZipStream(s, CompressionMode.Decompress))
                using (FileStream fs = File.Create(destPath)) gz.CopyTo(fs);
            }
        }

        private string ExtractJsonString(string json, string key)
        {
            string token = "\"" + key + "\":\"";
            int idx = json.IndexOf(token, StringComparison.Ordinal);
            if (idx < 0) return "";
            idx += token.Length;
            int end = json.IndexOf("\"", idx, StringComparison.Ordinal);
            return end > idx ? json.Substring(idx, end - idx) : "";
        }
    }
}
