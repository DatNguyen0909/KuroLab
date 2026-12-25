using System;
using System.Threading.Tasks;
using System.Windows.Input;

namespace KuroLabSetup.ViewModels
{
    public sealed class RelayCommand : ICommand
    {
        private readonly Action execute;
        private readonly Func<bool> canExecute;

        public RelayCommand(Action execute, Func<bool> canExecute = null)
        {
            this.execute = execute ?? throw new ArgumentNullException("execute");
            this.canExecute = canExecute;
        }

        public event EventHandler CanExecuteChanged;
        public bool CanExecute(object parameter) { return canExecute == null || canExecute(); }
        public void Execute(object parameter) { execute(); }
        public void RaiseCanExecuteChanged() { CanExecuteChanged?.Invoke(this, EventArgs.Empty); }
    }

    public sealed class AsyncRelayCommand : ICommand
    {
        private readonly Func<Task> executeAsync;
        private readonly Func<bool> canExecute;
        private bool isExecuting;

        public AsyncRelayCommand(Func<Task> executeAsync, Func<bool> canExecute = null)
        {
            this.executeAsync = executeAsync ?? throw new ArgumentNullException("executeAsync");
            this.canExecute = canExecute;
        }

        public event EventHandler CanExecuteChanged;
        public bool CanExecute(object parameter) { return !isExecuting && (canExecute == null || canExecute()); }

        public async void Execute(object parameter)
        {
            if (!CanExecute(parameter)) return;
            isExecuting = true;
            RaiseCanExecuteChanged();
            try { await executeAsync(); }
            finally
            {
                isExecuting = false;
                RaiseCanExecuteChanged();
            }
        }

        public void RaiseCanExecuteChanged() { CanExecuteChanged?.Invoke(this, EventArgs.Empty); }
    }
}
