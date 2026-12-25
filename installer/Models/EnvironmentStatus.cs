namespace KuroLabSetup.Models
{
    public sealed class EnvironmentStatus
    {
        public bool AntigravityFound { get; set; }
        public string AntigravityVersion { get; set; }
        public bool KuroLabInstalled { get; set; }
        public bool AutoGuardActive { get; set; }
    }
}
