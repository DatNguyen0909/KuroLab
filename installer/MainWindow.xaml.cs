using System.Windows;
using System.Windows.Input;
using KuroLabSetup.ViewModels;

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
            viewModel.RequestShowDialog += (title, message) =>
                MessageBox.Show(this, message, title, MessageBoxButton.OK, MessageBoxImage.Information);
            DataContext = viewModel;
            Loaded += async (s, e) => await viewModel.InitializeAsync();
        }

        private void DragHeader_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            if (e.ButtonState == MouseButtonState.Pressed) DragMove();
        }

        private void BtnMin_Click(object sender, RoutedEventArgs e) { WindowState = WindowState.Minimized; }
        private void BtnClose_Click(object sender, RoutedEventArgs e) { if (!viewModel.IsBusy) Close(); }
    }
}
