using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.IO;
using System.Reflection;
using System.Text;
using System.Windows.Data;

namespace KuroLabSetup.Services
{
    /// <summary>
    /// Centralized JSON-backed localization service (modeled after KuroCad.Common.Localization)
    /// supporting Vietnamese ("vi") and English ("en") via Components/Languages/*.json
    /// with EmbeddedResource fallback for single-file KuroLab-Setup.exe distribution.
    /// </summary>
    public sealed class LocalizationService : INotifyPropertyChanged
    {
        public const string EnglishCode = "en";
        public const string VietnameseCode = "vi";

        public static LocalizationService Instance { get; } = new LocalizationService();

        private readonly Dictionary<string, string> _fallbackEnglish = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        private Dictionary<string, string> _activeStrings = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        private string _currentLanguage = VietnameseCode;

        public event PropertyChangedEventHandler PropertyChanged;
        public event EventHandler LanguageChanged;

        private LocalizationService()
        {
            LoadLanguageDictionary(VietnameseCode);
        }

        public string CurrentLanguage => _currentLanguage;
        public bool IsVietnamese => string.Equals(_currentLanguage, VietnameseCode, StringComparison.OrdinalIgnoreCase);

        public string this[string key] => GetString(key);

        public string GetString(string key)
        {
            if (string.IsNullOrEmpty(key)) return string.Empty;
            if (_activeStrings.TryGetValue(key, out string val) && val != null) return val;
            if (_fallbackEnglish.TryGetValue(key, out string fb) && fb != null) return fb;
            return key;
        }

        public static string Get(string key) => Instance.GetString(key);

        public static string Format(string key, params object[] args)
        {
            string pattern = Instance.GetString(key);
            if (args == null || args.Length == 0) return pattern;
            try { return string.Format(pattern, args); }
            catch { return pattern; }
        }

        public void SetLanguage(string languageCode)
        {
            string normalized = NormalizeLanguageCode(languageCode);
            LoadLanguageDictionary(normalized);

            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(CurrentLanguage)));
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(IsVietnamese)));
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(Binding.IndexerName));
            LanguageChanged?.Invoke(this, EventArgs.Empty);
        }

        public void ToggleLanguage()
        {
            SetLanguage(IsVietnamese ? EnglishCode : VietnameseCode);
        }

        private void LoadLanguageDictionary(string languageCode)
        {
            string normalized = NormalizeLanguageCode(languageCode);
            _currentLanguage = normalized;

            LoadInto(_fallbackEnglish, EnglishCode);

            if (string.Equals(normalized, EnglishCode, StringComparison.OrdinalIgnoreCase))
            {
                _activeStrings = new Dictionary<string, string>(_fallbackEnglish, StringComparer.OrdinalIgnoreCase);
            }
            else
            {
                var targetDict = new Dictionary<string, string>(_fallbackEnglish, StringComparer.OrdinalIgnoreCase);
                LoadInto(targetDict, normalized);
                _activeStrings = targetDict;
            }
        }

        private static void LoadInto(Dictionary<string, string> target, string languageCode)
        {
            string jsonText = ReadLanguageJson(languageCode);
            if (string.IsNullOrEmpty(jsonText)) return;
            var parsed = TryParseFlatJson(jsonText);
            foreach (var kv in parsed)
            {
                target[kv.Key] = kv.Value;
            }
        }

        private static string ReadLanguageJson(string languageCode)
        {
            string fileName = NormalizeLanguageCode(languageCode) + ".json";

            // 1. Disk override / hot-reload (dev folder or Components\Languages next to exe)
            string diskPath = ResolveDiskPath(fileName);
            if (!string.IsNullOrEmpty(diskPath) && File.Exists(diskPath))
            {
                try { return File.ReadAllText(diskPath, Encoding.UTF8); }
                catch { }
            }

            // 2. EmbeddedResource fallback (single-file KuroLab-Setup.exe)
            try
            {
                var asm = Assembly.GetExecutingAssembly();
                string logicalName = "Languages." + fileName;
                using (var stream = asm.GetManifestResourceStream(logicalName))
                {
                    if (stream != null)
                    {
                        using (var reader = new StreamReader(stream, Encoding.UTF8))
                        {
                            return reader.ReadToEnd();
                        }
                    }
                }
            }
            catch { }

            return null;
        }

        private static string ResolveDiskPath(string fileName)
        {
            try
            {
                string assemblyDir = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
                if (string.IsNullOrEmpty(assemblyDir)) return null;

                string[] candidates =
                {
                    Path.Combine(assemblyDir, "Components", "Languages", fileName),
                    Path.Combine(assemblyDir, @"..\..\Components\Languages", fileName),
                    Path.Combine(assemblyDir, @"..\..\..\Components\Languages", fileName)
                };

                foreach (string candidate in candidates)
                {
                    try
                    {
                        string full = Path.GetFullPath(candidate);
                        if (File.Exists(full)) return full;
                    }
                    catch { }
                }
            }
            catch { }

            return null;
        }

        private static string NormalizeLanguageCode(string code)
        {
            if (!string.IsNullOrWhiteSpace(code) &&
                (code.StartsWith("vi", StringComparison.OrdinalIgnoreCase) ||
                 code.StartsWith("vn", StringComparison.OrdinalIgnoreCase)))
            {
                return VietnameseCode;
            }
            return EnglishCode;
        }

        private static Dictionary<string, string> TryParseFlatJson(string text)
        {
            var result = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            if (string.IsNullOrEmpty(text)) return result;

            int i = 0;
            int n = text.Length;
            while (i < n)
            {
                SkipWhitespaceAndComments(text, ref i);
                if (i >= n) break;

                char c = text[i];
                if (c == '{' || c == '}' || c == ',')
                {
                    i++;
                    continue;
                }

                if (c == '"')
                {
                    string key = ReadJsonString(text, ref i);
                    SkipWhitespaceAndComments(text, ref i);
                    if (i < n && text[i] == ':')
                    {
                        i++;
                        SkipWhitespaceAndComments(text, ref i);
                        if (i < n && text[i] == '"')
                        {
                            string val = ReadJsonString(text, ref i);
                            if (!string.IsNullOrEmpty(key)) result[key] = val;
                            continue;
                        }
                    }
                }
                i++;
            }

            return result;
        }

        private static void SkipWhitespaceAndComments(string text, ref int i)
        {
            int n = text.Length;
            while (i < n)
            {
                char c = text[i];
                if (char.IsWhiteSpace(c)) { i++; continue; }
                if (c == '/' && i + 1 < n)
                {
                    if (text[i + 1] == '/')
                    {
                        i += 2;
                        while (i < n && text[i] != '\n' && text[i] != '\r') i++;
                        continue;
                    }
                    if (text[i + 1] == '*')
                    {
                        i += 2;
                        while (i + 1 < n && !(text[i] == '*' && text[i + 1] == '/')) i++;
                        i += 2;
                        continue;
                    }
                }
                break;
            }
        }

        private static string ReadJsonString(string text, ref int i)
        {
            int n = text.Length;
            if (i >= n || text[i] != '"') return string.Empty;

            i++;
            var sb = new StringBuilder();
            while (i < n)
            {
                char c = text[i++];
                if (c == '"') break;
                if (c == '\\' && i < n)
                {
                    char esc = text[i++];
                    switch (esc)
                    {
                        case '"': sb.Append('"'); break;
                        case '\\': sb.Append('\\'); break;
                        case '/': sb.Append('/'); break;
                        case 'b': sb.Append('\b'); break;
                        case 'f': sb.Append('\f'); break;
                        case 'n': sb.Append('\n'); break;
                        case 'r': sb.Append('\r'); break;
                        case 't': sb.Append('\t'); break;
                        case 'u':
                            if (i + 4 <= n)
                            {
                                string hex = text.Substring(i, 4);
                                if (ushort.TryParse(hex, System.Globalization.NumberStyles.HexNumber, null, out ushort codeUnit))
                                {
                                    sb.Append((char)codeUnit);
                                    i += 4;
                                }
                            }
                            break;
                        default: sb.Append(esc); break;
                    }
                }
                else
                {
                    sb.Append(c);
                }
            }
            return sb.ToString();
        }
    }
}
