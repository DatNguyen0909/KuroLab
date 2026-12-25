using System.Windows;
using System.Windows.Input;
using KuroLabSetup.ViewModels;
using WinForms = System.Windows.Forms;

namespace KuroLabSetup
{
    public partial class MainWindow : Window
    {
        private readonly MainViewModel viewModel;

        public MainWindow()
        {
            InitializeComponent();
            viewModel = new MainViewModel();
            viewModel.RequestClose += Close;
            viewModel.RequestBrowseFolder += BrowseForFolder;
            DataContext = viewModel;
            Loaded += async (s, e) => await viewModel.InitializeAsync();
        }

        private string BrowseForFolder(string initialPath)
        {
            using (var dlg = new WinForms.FolderBrowserDialog())
            {
                dlg.SelectedPath = initialPath;
                dlg.ShowNewFolderButton = false;
                return dlg.ShowDialog() == WinForms.DialogResult.OK ? dlg.SelectedPath : null;
            }
        }

        private void DragHeader_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            if (e.ButtonState == MouseButtonState.Pressed) DragMove();
        }

        private void BtnMin_Click(object sender, RoutedEventArgs e) { WindowState = WindowState.Minimized; }
        private void BtnClose_Click(object sender, RoutedEventArgs e) { if (!viewModel.IsBusy) Close(); }
    }
}
