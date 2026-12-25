using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Text;
using System.Threading;
using KuroLabSetup.Models;

namespace KuroLabSetup.Services
{
    public sealed class InstallerService
    {
        private readonly string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        private const string TaskName = "KuroLabAutoGuard";

        public string DefaultAgDir { get { return Path.Combine(localAppData, "Programs", "antigravity"); } }
        public string KuroDir { get { return Path.Combine(localAppData, "KuroLab"); } }
        public string KuroBundle { get { return Path.Combine(KuroDir, "clean_bundle.js"); } }
        public string KuroRepack { get { return Path.Combine(KuroDir, "repack_asar.js"); } }
        public string KuroLauncherVbs { get { return Path.Combine(KuroDir, "KuroLab-Launcher.vbs"); } }
        public string KuroGuardVbs { get { return Path.Combine(KuroDir, "KuroLab-Guard.vbs"); } }
        public string ShortcutsLog { get { return Path.Combine(KuroDir, "wrapped_shortcuts.txt"); } }

        private string GetAgExe(string agDir) { return Path.Combine(agDir, "Antigravity.exe"); }
        private string GetAgResources(string agDir) { return Path.Combine(agDir, "resources"); }

        public EnvironmentStatus InspectEnvironment(string agDir)
        {
            string dir = string.IsNullOrWhiteSpace(agDir) ? DefaultAgDir : agDir.Trim();
            string exe = GetAgExe(dir);
            string res = GetAgResources(dir);

            var status = new EnvironmentStatus
            {
                AntigravityFound = File.Exists(exe) && File.Exists(Path.Combine(res, "app.asar")),
                AutoGuardActive = CheckScheduledTaskExists() || File.Exists(KuroLauncherVbs),
                AntigravityVersion = "",
                KuroLabInstalled = false
            };

            if (!status.AntigravityFound) return status;

            try
            {
                string tempRepack = Path.Combine(Path.GetTempPath(), "kurolab_status_check.js");
                ExtractResourceText("repack_asar.js", tempRepack);
                string output;
                int code = RunNodeScript(exe, tempRepack, "--status --resources \"" + res + "\"", out output);
                try { File.Delete(tempRepack); } catch { }
                if (code == 0 && !string.IsNullOrWhiteSpace(output))
                {
                    status.KuroLabInstalled = output.Contains("\"installed\":true");
                    status.AntigravityVersion = ExtractJsonString(output, "antigravityVersion");
                }
            }
            catch { }

            return status;
        }

        public void Install(string agDir, bool enableGuard, Action<int, string> onProgress, Action<string> onLog)
        {
            string dir = string.IsNullOrWhiteSpace(agDir) ? DefaultAgDir : agDir.Trim();
            string exe = GetAgExe(dir);
            string res = GetAgResources(dir);

            onProgress(18, "closing");
            CloseAntigravityProcesses(onLog);

            onProgress(38, "extracting");
            Directory.CreateDirectory(KuroDir);
            ExtractGzipResource("clean_bundle.js.gz", KuroBundle);
            ExtractResourceText("repack_asar.js", KuroRepack);
            onLog("Extracted core bundle to " + KuroDir);

            onProgress(65, "patching");
            string output;
            int code = RunNodeScript(exe, KuroRepack, "--install --bundle \"" + KuroBundle + "\" --resources \"" + res + "\"", out output);
            if (!string.IsNullOrWhiteSpace(output)) onLog(output.Trim());
            if (code != 0) throw new InvalidOperationException("Repack failed (exit code " + code + ").");

            if (enableGuard)
            {
                onProgress(86, "guard");
                SetupAutoGuard(dir, onLog);
            }
            else
            {
                RemoveAutoGuard(dir, onLog);
            }

            onProgress(100, "done");
        }

        public void Uninstall(string agDir, Action<int, string> onProgress, Action<string> onLog)
        {
            string dir = string.IsNullOrWhiteSpace(agDir) ? DefaultAgDir : agDir.Trim();
            string exe = GetAgExe(dir);
            string res = GetAgResources(dir);

            onProgress(20, "closing");
            CloseAntigravityProcesses(onLog);

            onProgress(50, "removing_guard");
            RemoveAutoGuard(dir, onLog);

            onProgress(78, "restoring");
            string tempRepack = Path.Combine(Path.GetTempPath(), "kurolab_uninstall.js");
            ExtractResourceText("repack_asar.js", tempRepack);
            string output;
            int code = RunNodeScript(exe, tempRepack, "--uninstall --resources \"" + res + "\"", out output);
            try { File.Delete(tempRepack); } catch { }
            if (!string.IsNullOrWhiteSpace(output)) onLog(output.Trim());
            if (code != 0) throw new InvalidOperationException("Restore failed (exit code " + code + ").");

            try { if (Directory.Exists(KuroDir)) Directory.Delete(KuroDir, true); } catch { }
            onProgress(100, "done");
        }

        public void LaunchAntigravity(string agDir, bool viaGuard, Action<string> onLog)
        {
            string exe = GetAgExe(string.IsNullOrWhiteSpace(agDir) ? DefaultAgDir : agDir.Trim());
            try
            {
                if (viaGuard && File.Exists(KuroLauncherVbs))
                    Process.Start(new ProcessStartInfo("wscript.exe", "\"" + KuroLauncherVbs + "\"") { UseShellExecute = true });
                else if (File.Exists(exe))
                    Process.Start(new ProcessStartInfo(exe) { UseShellExecute = true });
            }
            catch (Exception ex) { onLog("Launch warning: " + ex.Message); }
        }

        private void CloseAntigravityProcesses(Action<string> onLog)
        {
            Process[] procs = Process.GetProcessesByName("Antigravity");
            if (procs.Length == 0) return;
            onLog("Closing " + procs.Length + " running Antigravity process(es)...");
            foreach (var p in procs) { try { p.CloseMainWindow(); } catch { } }
            Thread.Sleep(1500);
            foreach (var p in Process.GetProcessesByName("Antigravity")) { try { if (!p.HasExited) p.Kill(); } catch { } }
            Thread.Sleep(600);
        }

        private void SetupAutoGuard(string agDir, Action<string> onLog)
        {
            string exe = GetAgExe(agDir);
            string res = GetAgResources(agDir);

            string launcherVbs =
                "Set sh = CreateObject(\"WScript.Shell\")\r\n" +
                "Set env = sh.Environment(\"Process\")\r\n" +
                "env(\"ELECTRON_RUN_AS_NODE\") = \"1\"\r\n" +
                "agExe = \"" + exe.Replace("\"", "\"\"") + "\"\r\n" +
                "agRes = \"" + res.Replace("\"", "\"\"") + "\"\r\n" +
                "repackJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\repack_asar.js\")\r\n" +
                "bundleJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\clean_bundle.js\")\r\n" +
                "sh.Run \"\"\"\" & agExe & \"\"\" \"\"\" & repackJs & \"\"\" --guard --bundle \"\"\" & bundleJs & \"\"\" --resources \"\"\" & agRes & \"\"\"\", 0, True\r\n" +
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
                "  agExe = \"" + exe.Replace("\"", "\"\"") + "\"\r\n" +
                "  agRes = \"" + res.Replace("\"", "\"\"") + "\"\r\n" +
                "  repackJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\repack_asar.js\")\r\n" +
                "  bundleJs = sh.ExpandEnvironmentStrings(\"%LOCALAPPDATA%\\KuroLab\\clean_bundle.js\")\r\n" +
                "  sh.Run \"\"\"\" & agExe & \"\"\" \"\"\" & repackJs & \"\"\" --guard --bundle \"\"\" & bundleJs & \"\"\" --resources \"\"\" & agRes & \"\"\"\", 0, True\r\n" +
                "End If\r\n";
            File.WriteAllText(KuroGuardVbs, guardVbs, Encoding.ASCII);

            string schOut;
            int schCode = RunHidden("schtasks.exe", "/Create /F /SC ONLOGON /TN \"" + TaskName + "\" /TR \"wscript.exe \\\"" + KuroGuardVbs + "\\\"\"", out schOut);
            onLog(schCode == 0 ? "Registered Auto-Guard logon task." : "Logon task note: " + schOut.Trim());
            WrapShortcuts(agDir, onLog);
        }

        private void RemoveAutoGuard(string agDir, Action<string> onLog)
        {
            string schOut;
            RunHidden("schtasks.exe", "/Delete /F /TN \"" + TaskName + "\"", out schOut);
            RestoreShortcuts(agDir, onLog);
            try { if (File.Exists(KuroLauncherVbs)) File.Delete(KuroLauncherVbs); } catch { }
            try { if (File.Exists(KuroGuardVbs)) File.Delete(KuroGuardVbs); } catch { }
            onLog("Auto-Guard removed.");
        }

        private bool CheckScheduledTaskExists()
        {
            string outText;
            return RunHidden("schtasks.exe", "/Query /TN \"" + TaskName + "\"", out outText) == 0;
        }

        private void WrapShortcuts(string agDir, Action<string> onLog)
        {
            string exe = GetAgExe(agDir);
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
                        if (target.Equals(exe, StringComparison.OrdinalIgnoreCase))
                        {
                            sc.TargetPath = Path.Combine(Environment.SystemDirectory, "wscript.exe");
                            sc.Arguments = "\"" + KuroLauncherVbs + "\"";
                            sc.WorkingDirectory = agDir;
                            sc.IconLocation = exe + ",0";
                            sc.Save();
                            wrapped.Add(lnkPath);
                        }
                    }
                    catch { }
                }
                if (wrapped.Count > 0)
                {
                    File.WriteAllLines(ShortcutsLog, wrapped.ToArray(), Encoding.UTF8);
                    onLog("Wrapped " + wrapped.Count + " Antigravity shortcut(s).");
                }
            }
            catch (Exception ex) { onLog("Shortcut note: " + ex.Message); }
        }

        private void RestoreShortcuts(string agDir, Action<string> onLog)
        {
            string exe = GetAgExe(agDir);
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
                            sc.TargetPath = exe;
                            sc.Arguments = "";
                            sc.WorkingDirectory = agDir;
                            sc.IconLocation = exe + ",0";
                            sc.Save();
                            restored++;
                        }
                    }
                    catch { }
                }
                try { if (File.Exists(ShortcutsLog)) File.Delete(ShortcutsLog); } catch { }
                if (restored > 0) onLog("Restored " + restored + " original shortcut(s).");
            }
            catch { }
        }

        private static void CollectShortcuts(string dir, List<string> results)
        {
            if (string.IsNullOrEmpty(dir) || !Directory.Exists(dir)) return;
            try { results.AddRange(Directory.GetFiles(dir, "*Antigravity*.lnk", SearchOption.AllDirectories)); } catch { }
        }

        private static int RunNodeScript(string agExe, string scriptPath, string extraArgs, out string output)
        {
            var psi = new ProcessStartInfo
            {
                FileName = agExe,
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

        private static int RunHidden(string exe, string args, out string output)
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

        private static void ExtractResourceText(string resourceName, string destPath)
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resourceName))
            {
                if (s == null) throw new InvalidOperationException("Missing resource: " + resourceName);
                using (FileStream fs = File.Create(destPath)) s.CopyTo(fs);
            }
        }

        private static void ExtractGzipResource(string resourceName, string destPath)
        {
            using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resourceName))
            {
                if (s == null) throw new InvalidOperationException("Missing resource: " + resourceName);
                using (GZipStream gz = new GZipStream(s, CompressionMode.Decompress))
                using (FileStream fs = File.Create(destPath)) gz.CopyTo(fs);
            }
        }

        private static string ExtractJsonString(string json, string key)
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
