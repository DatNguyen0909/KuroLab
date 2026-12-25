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
using System.Windows.Controls;
using System.Windows.Controls.Primitives;
using System.Windows.Input;
using System.Windows.Markup;
using System.Windows.Media;
using System.Windows.Shapes;

[assembly: AssemblyTitle("KuroLab Setup")]
[assembly: AssemblyDescription("KuroLab — Chibi Coding Companions Installer for Antigravity Desktop")]
[assembly: AssemblyCompany("KuroLab Studio")]
[assembly: AssemblyProduct("KuroLab")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace KuroLabSetup
{
    public class Program
    {
        [STAThread]
        public static void Main()
        {
            var app = new Application();
            var win = new SetupController().CreateWindow();
            app.Run(win);
        }
    }

    public class SetupController
    {
        private readonly string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        private string AgDir { get { return System.IO.Path.Combine(localAppData, "Programs", "antigravity"); } }
        private string AgExe { get { return System.IO.Path.Combine(AgDir, "Antigravity.exe"); } }
        private string AgResources { get { return System.IO.Path.Combine(AgDir, "resources"); } }
        private string KuroDir { get { return System.IO.Path.Combine(localAppData, "KuroLab"); } }
        private string KuroBundle { get { return System.IO.Path.Combine(KuroDir, "clean_bundle.js"); } }
        private string KuroRepack { get { return System.IO.Path.Combine(KuroDir, "repack_asar.js"); } }
        private string KuroLauncherVbs { get { return System.IO.Path.Combine(KuroDir, "KuroLab-Launcher.vbs"); } }
        private string KuroGuardVbs { get { return System.IO.Path.Combine(KuroDir, "KuroLab-Guard.vbs"); } }
        private string ShortcutsLog { get { return System.IO.Path.Combine(KuroDir, "wrapped_shortcuts.txt"); } }
        private const string TaskName = "KuroLabAutoGuard";

        private Window win;
        private TextBlock lblSubtitle, lblAgTitle, lblAgVal, lblKlTitle, lblKlVal, lblGuardTitle, lblGuardVal;
        private Ellipse dotAg, dotKl, dotGuard;
        private TextBlock lblOptGuard, lblOptGuardSub, lblOptLaunch, lblConsent, lblPercent, lblStatus, lblFooter;
        private ToggleButton chkAutoGuard, chkRelaunch;
        private CheckBox chkConsent;
        private Button btnLang, btnInstall, btnUninstall, btnToggleLog, btnViewTerms;
        private Border progressTrack, progressFill, logPanel;
        private TextBox txtLog;

        private bool isVi = true;
        private bool isBusy = false;
        private bool agFound = false;
        private string agVersion = "";
        private bool klInstalled = false;
        private bool guardActive = false;

        private static readonly string MainXaml = @"
<Window xmlns='http://schemas.microsoft.com/winfx/2006/xaml/presentation'
        xmlns:x='http://schemas.microsoft.com/winfx/2006/xaml'
        Title='KuroLab Setup' Width='580' SizeToContent='Height'
        WindowStartupLocation='CenterScreen' WindowStyle='None'
        AllowsTransparency='True' Background='Transparent'
        ResizeMode='NoResize' FontFamily='Montserrat, Segoe UI' UseLayoutRounding='True'
        TextOptions.TextFormattingMode='Display'>
  <Window.Resources>
    <Style x:Key='WinCtrlBtn' TargetType='Button'>
      <Setter Property='Width' Value='30'/>
      <Setter Property='Height' Value='30'/>
      <Setter Property='Background' Value='Transparent'/>
      <Setter Property='Foreground' Value='#94A3B8'/>
      <Setter Property='BorderThickness' Value='0'/>
      <Setter Property='Cursor' Value='Hand'/>
      <Setter Property='FontSize' Value='12'/>
      <Setter Property='FontWeight' Value='SemiBold'/>
      <Setter Property='Template'>
        <Setter.Value>
          <ControlTemplate TargetType='Button'>
            <Border x:Name='bd' CornerRadius='8' Background='{TemplateBinding Background}'>
              <ContentPresenter HorizontalAlignment='Center' VerticalAlignment='Center'/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property='IsMouseOver' Value='True'>
                <Setter TargetName='bd' Property='Background' Value='#1E293B'/>
                <Setter Property='Foreground' Value='#F8FAFC'/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>

    <Style x:Key='LangPillBtn' TargetType='Button'>
      <Setter Property='Height' Value='28'/>
      <Setter Property='Padding' Value='12,0'/>
      <Setter Property='Background' Value='#172036'/>
      <Setter Property='Foreground' Value='#E2E8F0'/>
      <Setter Property='BorderBrush' Value='#2E3C5C'/>
      <Setter Property='BorderThickness' Value='1'/>
      <Setter Property='Cursor' Value='Hand'/>
      <Setter Property='FontSize' Value='11.5'/>
      <Setter Property='FontWeight' Value='Bold'/>
      <Setter Property='Template'>
        <Setter.Value>
          <ControlTemplate TargetType='Button'>
            <Border x:Name='bd' CornerRadius='14' Background='{TemplateBinding Background}'
                    BorderBrush='{TemplateBinding BorderBrush}' BorderThickness='{TemplateBinding BorderThickness}'
                    Padding='{TemplateBinding Padding}'>
              <ContentPresenter HorizontalAlignment='Center' VerticalAlignment='Center'/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property='IsMouseOver' Value='True'>
                <Setter TargetName='bd' Property='Background' Value='#223052'/>
                <Setter TargetName='bd' Property='BorderBrush' Value='#6366F1'/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>

    <Style x:Key='ModernToggle' TargetType='ToggleButton'>
      <Setter Property='Width' Value='42'/>
      <Setter Property='Height' Value='24'/>
      <Setter Property='Cursor' Value='Hand'/>
      <Setter Property='Template'>
        <Setter.Value>
          <ControlTemplate TargetType='ToggleButton'>
            <Border x:Name='track' CornerRadius='12' Background='#27324A' BorderBrush='#3A4A6B' BorderThickness='1'>
              <Ellipse x:Name='knob' Width='16' Height='16' Fill='#F8FAFC' HorizontalAlignment='Left' Margin='3,0,0,0'/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property='IsChecked' Value='True'>
                <Setter TargetName='track' Property='Background'>
                  <Setter.Value>
                    <LinearGradientBrush StartPoint='0,0' EndPoint='1,0'>
                      <GradientStop Color='#6366F1' Offset='0'/>
                      <GradientStop Color='#8B5CF6' Offset='1'/>
                    </LinearGradientBrush>
                  </Setter.Value>
                </Setter>
                <Setter TargetName='track' Property='BorderBrush' Value='#818CF8'/>
                <Setter TargetName='knob' Property='HorizontalAlignment' Value='Right'/>
                <Setter TargetName='knob' Property='Margin' Value='0,0,3,0'/>
              </Trigger>
              <Trigger Property='IsEnabled' Value='False'>
                <Setter TargetName='track' Property='Opacity' Value='0.45'/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>

    <Style x:Key='PrimaryBtn' TargetType='Button'>
      <Setter Property='Height' Value='44'/>
      <Setter Property='Foreground' Value='#FFFFFF'/>
      <Setter Property='FontSize' Value='13.5'/>
      <Setter Property='FontWeight' Value='Bold'/>
      <Setter Property='Cursor' Value='Hand'/>
      <Setter Property='Template'>
        <Setter.Value>
          <ControlTemplate TargetType='Button'>
            <Border x:Name='bd' CornerRadius='12' Padding='16,0'>
              <Border.Background>
                <LinearGradientBrush StartPoint='0,0' EndPoint='1,0.5'>
                  <GradientStop Color='#6366F1' Offset='0'/>
                  <GradientStop Color='#8B5CF6' Offset='1'/>
                </LinearGradientBrush>
              </Border.Background>
              <ContentPresenter HorizontalAlignment='Center' VerticalAlignment='Center'/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property='IsMouseOver' Value='True'>
                <Setter TargetName='bd' Property='Opacity' Value='0.92'/>
              </Trigger>
              <Trigger Property='IsPressed' Value='True'>
                <Setter TargetName='bd' Property='Opacity' Value='0.82'/>
              </Trigger>
              <Trigger Property='IsEnabled' Value='False'>
                <Setter TargetName='bd' Property='Background' Value='#1E293B'/>
                <Setter Property='Foreground' Value='#64748B'/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>

    <Style x:Key='SecondaryBtn' TargetType='Button'>
      <Setter Property='Height' Value='44'/>
      <Setter Property='Foreground' Value='#E2E8F0'/>
      <Setter Property='FontSize' Value='13'/>
      <Setter Property='FontWeight' Value='SemiBold'/>
      <Setter Property='Cursor' Value='Hand'/>
      <Setter Property='Template'>
        <Setter.Value>
          <ControlTemplate TargetType='Button'>
            <Border x:Name='bd' CornerRadius='12' Background='#141C2E' BorderBrush='#2C3A57' BorderThickness='1' Padding='14,0'>
              <ContentPresenter HorizontalAlignment='Center' VerticalAlignment='Center'/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property='IsMouseOver' Value='True'>
                <Setter TargetName='bd' Property='Background' Value='#1E293B'/>
                <Setter TargetName='bd' Property='BorderBrush' Value='#475569'/>
              </Trigger>
              <Trigger Property='IsEnabled' Value='False'>
                <Setter TargetName='bd' Property='Opacity' Value='0.45'/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>
  </Window.Resources>

  <Border Margin='14' CornerRadius='20' BorderBrush='#2A3654' BorderThickness='1.2'>
    <Border.Background>
      <LinearGradientBrush StartPoint='0,0' EndPoint='0.2,1'>
        <GradientStop Color='#12182B' Offset='0'/>
        <GradientStop Color='#0B0F1A' Offset='0.42'/>
        <GradientStop Color='#090C15' Offset='1'/>
      </LinearGradientBrush>
    </Border.Background>
    <Border.Effect>
      <DropShadowEffect BlurRadius='24' ShadowDepth='6' Direction='270' Color='#000000' Opacity='0.55'/>
    </Border.Effect>

    <StackPanel Margin='24,20,24,18'>
      <!-- Draggable Title Header -->
      <Grid x:Name='DragHeader' Background='Transparent' Margin='0,0,0,18'>
        <Grid.ColumnDefinitions>
          <ColumnDefinition Width='Auto'/>
          <ColumnDefinition Width='*'/>
          <ColumnDefinition Width='Auto'/>
        </Grid.ColumnDefinitions>

        <!-- Exact KuroLab SVG Icon (assets/kurolab-icon.svg) -->
        <Viewbox Width='54' Height='54' Grid.Column='0' Margin='0,0,14,0'>
          <Canvas Width='512' Height='512'>
            <Rectangle Canvas.Left='20' Canvas.Top='20' Width='472' Height='472' RadiusX='116' RadiusY='116'>
              <Rectangle.Fill>
                <LinearGradientBrush StartPoint='0,0' EndPoint='1,1'>
                  <GradientStop Color='#1E1B4B' Offset='0'/>
                  <GradientStop Color='#0F172A' Offset='0.52'/>
                  <GradientStop Color='#090D16' Offset='1'/>
                </LinearGradientBrush>
              </Rectangle.Fill>
            </Rectangle>
            <Rectangle Canvas.Left='24' Canvas.Top='24' Width='464' Height='464' RadiusX='112' RadiusY='112' StrokeThickness='10' Opacity='0.9'>
              <Rectangle.Stroke>
                <LinearGradientBrush StartPoint='0,0' EndPoint='1,1'>
                  <GradientStop Color='#38BDF8' Offset='0'/>
                  <GradientStop Color='#A855F7' Offset='0.5'/>
                  <GradientStop Color='#FBBF24' Offset='1'/>
                </LinearGradientBrush>
              </Rectangle.Stroke>
            </Rectangle>
            <!-- Sparkle & Bubbles -->
            <Path Data='M396,76 L406,106 L436,116 L406,126 L396,156 L386,126 L356,116 L386,106 Z'>
              <Path.Fill>
                <LinearGradientBrush StartPoint='0,0' EndPoint='1,1'>
                  <GradientStop Color='#FEF08A' Offset='0'/>
                  <GradientStop Color='#F59E0B' Offset='1'/>
                </LinearGradientBrush>
              </Path.Fill>
            </Path>
            <Ellipse Canvas.Left='420' Canvas.Top='78' Width='12' Height='12' Fill='#38BDF8'/>
            <Ellipse Canvas.Left='90' Canvas.Top='106' Width='20' Height='20' Fill='#A855F7' Opacity='0.72'/>
            <Ellipse Canvas.Left='116' Canvas.Top='86' Width='12' Height='12' Fill='#38BDF8' Opacity='0.8'/>
            <!-- Tail & Body -->
            <Path Data='M312,412 C376,416 408,374 394,324 C388,304 366,308 370,328 C376,356 356,386 312,386 Z' Fill='#111115' Stroke='#5938BDF8' StrokeThickness='4'/>
            <Path Data='M188,340 C172,388 182,428 248,428 C314,428 326,388 308,340 Z' Fill='#111115' Stroke='#24FFFFFF' StrokeThickness='4'/>
            <!-- Whiskers -->
            <Line X1='128' Y1='278' X2='72' Y2='270' Stroke='#E2E8F0' StrokeThickness='7' StrokeStartLineCap='Round' StrokeEndLineCap='Round' Opacity='0.92'/>
            <Line X1='132' Y1='302' X2='80' Y2='320' Stroke='#E2E8F0' StrokeThickness='7' StrokeStartLineCap='Round' StrokeEndLineCap='Round' Opacity='0.92'/>
            <Line X1='384' Y1='278' X2='440' Y2='270' Stroke='#E2E8F0' StrokeThickness='7' StrokeStartLineCap='Round' StrokeEndLineCap='Round' Opacity='0.92'/>
            <Line X1='380' Y1='302' X2='432' Y2='320' Stroke='#E2E8F0' StrokeThickness='7' StrokeStartLineCap='Round' StrokeEndLineCap='Round' Opacity='0.92'/>
            <!-- Head -->
            <Path Data='M150,186 C140,126 154,94 180,104 C202,112 218,134 228,150 C246,146 266,146 284,150 C294,134 310,112 332,104 C358,94 372,126 362,186 C392,216 400,256 388,298 C374,344 324,366 256,366 C188,366 138,344 124,298 C112,256 120,216 150,186 Z' Stroke='#30FFFFFF' StrokeThickness='5' StrokeLineJoin='Round'>
              <Path.Fill>
                <LinearGradientBrush StartPoint='0,0' EndPoint='0,1'>
                  <GradientStop Color='#18181B' Offset='0'/>
                  <GradientStop Color='#050507' Offset='1'/>
                </LinearGradientBrush>
              </Path.Fill>
            </Path>
            <Path Data='M168,172 C164,138 172,124 186,130 C198,136 206,148 212,160 Z' Fill='#A855F7' Opacity='0.24'/>
            <Path Data='M344,172 C348,138 340,124 326,130 C314,136 306,148 300,160 Z' Fill='#38BDF8' Opacity='0.24'/>
            <!-- Eyes -->
            <Ellipse Canvas.Left='146' Canvas.Top='194' Width='100' Height='116' Fill='#FFFFFF'/>
            <Ellipse Canvas.Left='266' Canvas.Top='194' Width='100' Height='116' Fill='#FFFFFF'/>
            <Ellipse Canvas.Left='193' Canvas.Top='225' Width='50' Height='66' Fill='#09090B'/>
            <Ellipse Canvas.Left='199' Canvas.Top='234' Width='20' Height='20' Fill='#FFFFFF'/>
            <Ellipse Canvas.Left='221' Canvas.Top='267' Width='9' Height='9' Fill='#FBBF24'/>
            <Ellipse Canvas.Left='313' Canvas.Top='225' Width='50' Height='66' Fill='#09090B'/>
            <Ellipse Canvas.Left='319' Canvas.Top='234' Width='20' Height='20' Fill='#FFFFFF'/>
            <Ellipse Canvas.Left='341' Canvas.Top='267' Width='9' Height='9' Fill='#FBBF24'/>
            <!-- Gold Bell -->
            <Ellipse Canvas.Left='243' Canvas.Top='357' Width='26' Height='26' Fill='#FBBF24' Stroke='#09090B' StrokeThickness='4'/>
            <Ellipse Canvas.Left='253' Canvas.Top='370' Width='6' Height='6' Fill='#09090B'/>
          </Canvas>
        </Viewbox>

        <StackPanel Grid.Column='1' VerticalAlignment='Center'>
          <StackPanel Orientation='Horizontal' VerticalAlignment='Center'>
            <TextBlock Text='KuroLab Setup' FontSize='20' FontWeight='Bold' Foreground='#F8FAFC'/>
            <Border Margin='8,2,0,0' Padding='7,2' CornerRadius='99' Background='#1E293B' BorderBrush='#334155' BorderThickness='1' VerticalAlignment='Center'>
              <TextBlock Text='v1.0' FontSize='10.5' FontWeight='Bold' Foreground='#38BDF8'/>
            </Border>
          </StackPanel>
          <TextBlock x:Name='lblSubtitle' Margin='0,3,0,0' FontSize='12' Foreground='#94A3B8' TextTrimming='CharacterEllipsis'/>
        </StackPanel>

        <StackPanel Grid.Column='2' Orientation='Horizontal' VerticalAlignment='Top' Margin='8,0,0,0'>
          <Button x:Name='btnLang' Content='VI' Style='{StaticResource LangPillBtn}' Margin='0,0,6,0'/>
          <Button x:Name='btnMin' Content='—' Style='{StaticResource WinCtrlBtn}' Margin='0,0,2,0'/>
          <Button x:Name='btnClose' Content='✕' Style='{StaticResource WinCtrlBtn}'/>
        </StackPanel>
      </Grid>

      <!-- Environment Status Card -->
      <Border CornerRadius='14' Background='#111829' BorderBrush='#222D47' BorderThickness='1' Padding='16,14' Margin='0,0,0,12'>
        <StackPanel>
          <Grid Margin='0,0,0,10'>
            <TextBlock x:Name='lblAgTitle' FontSize='12.5' Foreground='#94A3B8' VerticalAlignment='Center'/>
            <StackPanel Orientation='Horizontal' HorizontalAlignment='Right' VerticalAlignment='Center'>
              <Ellipse x:Name='dotAg' Width='8' Height='8' Margin='0,1,7,0' Fill='#34D399'/>
              <TextBlock x:Name='lblAgVal' FontSize='12.5' FontWeight='Bold' Foreground='#F8FAFC'/>
            </StackPanel>
          </Grid>
          <Border Height='1' Background='#1A2338' Margin='0,0,0,10'/>
          <Grid Margin='0,0,0,10'>
            <TextBlock x:Name='lblKlTitle' FontSize='12.5' Foreground='#94A3B8' VerticalAlignment='Center'/>
            <StackPanel Orientation='Horizontal' HorizontalAlignment='Right' VerticalAlignment='Center'>
              <Ellipse x:Name='dotKl' Width='8' Height='8' Margin='0,1,7,0' Fill='#FBBF24'/>
              <TextBlock x:Name='lblKlVal' FontSize='12.5' FontWeight='Bold' Foreground='#F8FAFC'/>
            </StackPanel>
          </Grid>
          <Border Height='1' Background='#1A2338' Margin='0,0,0,10'/>
          <Grid>
            <TextBlock x:Name='lblGuardTitle' FontSize='12.5' Foreground='#94A3B8' VerticalAlignment='Center'/>
            <StackPanel Orientation='Horizontal' HorizontalAlignment='Right' VerticalAlignment='Center'>
              <Ellipse x:Name='dotGuard' Width='8' Height='8' Margin='0,1,7,0' Fill='#64748B'/>
              <TextBlock x:Name='lblGuardVal' FontSize='12.5' FontWeight='Bold' Foreground='#F8FAFC'/>
            </StackPanel>
          </Grid>
        </StackPanel>
      </Border>

      <!-- Options Card with Modern Toggle Switches -->
      <Border CornerRadius='14' Background='#0F1524' BorderBrush='#1E2942' BorderThickness='1' Padding='16,12' Margin='0,0,0,16'>
        <StackPanel>
          <Grid Margin='0,0,0,12'>
            <Grid.ColumnDefinitions>
              <ColumnDefinition Width='*'/>
              <ColumnDefinition Width='Auto'/>
            </Grid.ColumnDefinitions>
            <StackPanel Grid.Column='0' Margin='0,0,14,0' VerticalAlignment='Center'>
              <TextBlock x:Name='lblOptGuard' FontSize='12.5' FontWeight='SemiBold' Foreground='#E2E8F0' TextWrapping='Wrap'/>
              <TextBlock x:Name='lblOptGuardSub' Margin='0,2,0,0' FontSize='11' Foreground='#64748B' TextWrapping='Wrap'/>
            </StackPanel>
            <ToggleButton x:Name='chkAutoGuard' Grid.Column='1' IsChecked='True' Style='{StaticResource ModernToggle}' VerticalAlignment='Center'/>
          </Grid>
          <Border Height='1' Background='#1A2338' Margin='0,0,0,10'/>
          <Grid>
            <Grid.ColumnDefinitions>
              <ColumnDefinition Width='*'/>
              <ColumnDefinition Width='Auto'/>
            </Grid.ColumnDefinitions>
            <TextBlock x:Name='lblOptLaunch' Grid.Column='0' FontSize='12.5' Foreground='#CBD5E1' VerticalAlignment='Center' Margin='0,0,14,0' TextWrapping='Wrap'/>
            <ToggleButton x:Name='chkRelaunch' Grid.Column='1' IsChecked='True' Style='{StaticResource ModernToggle}' VerticalAlignment='Center'/>
          </Grid>
        </StackPanel>
      </Border>

      <!-- Consent / Permission Agreement Row -->
      <Border CornerRadius='11' Background='#0D1321' BorderBrush='#1E2942' BorderThickness='1' Padding='12,10' Margin='0,0,0,14'>
        <Grid>
          <Grid.ColumnDefinitions>
            <ColumnDefinition Width='Auto'/>
            <ColumnDefinition Width='*'/>
            <ColumnDefinition Width='Auto'/>
          </Grid.ColumnDefinitions>
          <CheckBox x:Name='chkConsent' Grid.Column='0' IsChecked='False' VerticalAlignment='Center' Margin='0,0,10,0' Cursor='Hand'/>
          <TextBlock x:Name='lblConsent' Grid.Column='1' FontSize='11.5' Foreground='#CBD5E1' TextWrapping='Wrap' VerticalAlignment='Center' Cursor='Hand'/>
          <Button x:Name='btnViewTerms' Grid.Column='2' Background='Transparent' BorderThickness='0' Foreground='#38BDF8' FontSize='11' FontWeight='SemiBold' Cursor='Hand' Padding='8,2' VerticalAlignment='Center'/>
        </Grid>
      </Border>

      <!-- Primary & Secondary Action Buttons -->
      <Grid Margin='0,0,0,14'>
        <Grid.ColumnDefinitions>
          <ColumnDefinition Width='1.85*'/>
          <ColumnDefinition Width='10'/>
          <ColumnDefinition Width='1*'/>
        </Grid.ColumnDefinitions>
        <Button x:Name='btnInstall' Grid.Column='0' Style='{StaticResource PrimaryBtn}'/>
        <Button x:Name='btnUninstall' Grid.Column='2' Style='{StaticResource SecondaryBtn}'/>
      </Grid>

      <!-- Sleek Gradient Progress Track with Live Percentage -->
      <Grid Margin='0,0,0,8'>
        <Grid.ColumnDefinitions>
          <ColumnDefinition Width='*'/>
          <ColumnDefinition Width='Auto'/>
        </Grid.ColumnDefinitions>
        <Border x:Name='progressTrack' Grid.Column='0' Height='6' CornerRadius='3' Background='#172033' VerticalAlignment='Center' ClipToBounds='True'>
          <Border x:Name='progressFill' Width='0' HorizontalAlignment='Left' CornerRadius='3'>
            <Border.Background>
              <LinearGradientBrush StartPoint='0,0' EndPoint='1,0'>
                <GradientStop Color='#38BDF8' Offset='0'/>
                <GradientStop Color='#8B5CF6' Offset='0.6'/>
                <GradientStop Color='#FBBF24' Offset='1'/>
              </LinearGradientBrush>
            </Border.Background>
          </Border>
        </Border>
        <TextBlock x:Name='lblPercent' Grid.Column='1' Text='0%' Margin='10,0,0,0' MinWidth='36' TextAlignment='Right'
                   FontSize='11.5' FontWeight='Bold' Foreground='#38BDF8' VerticalAlignment='Center'/>
      </Grid>

      <!-- Status Line + Expandable Log Toggle -->
      <Grid Margin='0,0,0,6'>
        <Grid.ColumnDefinitions>
          <ColumnDefinition Width='*'/>
          <ColumnDefinition Width='Auto'/>
        </Grid.ColumnDefinitions>
        <TextBlock x:Name='lblStatus' Grid.Column='0' FontSize='11.8' FontWeight='SemiBold' Foreground='#94A3B8' VerticalAlignment='Center' TextTrimming='CharacterEllipsis'/>
        <Button x:Name='btnToggleLog' Grid.Column='1' Background='Transparent' BorderThickness='0' Foreground='#64748B' FontSize='11' FontWeight='SemiBold' Cursor='Hand' Padding='6,2'/>
      </Grid>

      <!-- Collapsible Clean Dark Log Box -->
      <Border x:Name='logPanel' Visibility='Collapsed' CornerRadius='10' Background='#070A12' BorderBrush='#1C253B' BorderThickness='1' Padding='8,6' Margin='0,4,0,8'>
        <TextBox x:Name='txtLog' Height='74' IsReadOnly='True' TextWrapping='Wrap' VerticalScrollBarVisibility='Auto'
                 Background='Transparent' Foreground='#94A3B8' BorderThickness='0' FontFamily='Consolas' FontSize='11'/>
      </Border>

      <!-- Footer -->
      <TextBlock x:Name='lblFooter' Margin='0,6,0,0' FontSize='10.8' Foreground='#475569' HorizontalAlignment='Center'/>
    </StackPanel>
  </Border>
</Window>";

        public Window CreateWindow()
        {
            win = (Window)XamlReader.Parse(MainXaml);

            var dragHeader = (Grid)win.FindName("DragHeader");
            dragHeader.MouseLeftButtonDown += (s, e) => { if (e.ButtonState == MouseButtonState.Pressed) win.DragMove(); };

            lblSubtitle = (TextBlock)win.FindName("lblSubtitle");
            lblAgTitle = (TextBlock)win.FindName("lblAgTitle");
            lblAgVal = (TextBlock)win.FindName("lblAgVal");
            lblKlTitle = (TextBlock)win.FindName("lblKlTitle");
            lblKlVal = (TextBlock)win.FindName("lblKlVal");
            lblGuardTitle = (TextBlock)win.FindName("lblGuardTitle");
            lblGuardVal = (TextBlock)win.FindName("lblGuardVal");
            dotAg = (Ellipse)win.FindName("dotAg");
            dotKl = (Ellipse)win.FindName("dotKl");
            dotGuard = (Ellipse)win.FindName("dotGuard");

            lblOptGuard = (TextBlock)win.FindName("lblOptGuard");
            lblOptGuardSub = (TextBlock)win.FindName("lblOptGuardSub");
            lblOptLaunch = (TextBlock)win.FindName("lblOptLaunch");
            lblConsent = (TextBlock)win.FindName("lblConsent");
            lblPercent = (TextBlock)win.FindName("lblPercent");
            chkAutoGuard = (ToggleButton)win.FindName("chkAutoGuard");
            chkRelaunch = (ToggleButton)win.FindName("chkRelaunch");
            chkConsent = (CheckBox)win.FindName("chkConsent");

            btnLang = (Button)win.FindName("btnLang");
            btnInstall = (Button)win.FindName("btnInstall");
            btnUninstall = (Button)win.FindName("btnUninstall");
            btnToggleLog = (Button)win.FindName("btnToggleLog");
            btnViewTerms = (Button)win.FindName("btnViewTerms");
            progressTrack = (Border)win.FindName("progressTrack");
            progressFill = (Border)win.FindName("progressFill");
            lblStatus = (TextBlock)win.FindName("lblStatus");
            logPanel = (Border)win.FindName("logPanel");
            txtLog = (TextBox)win.FindName("txtLog");
            lblFooter = (TextBlock)win.FindName("lblFooter");

            ((Button)win.FindName("btnMin")).Click += (s, e) => win.WindowState = WindowState.Minimized;
            ((Button)win.FindName("btnClose")).Click += (s, e) => { if (!isBusy) win.Close(); };
            btnLang.Click += (s, e) => { isVi = !isVi; ApplyLanguage(); };
            chkConsent.Checked += (s, e) => UpdateStatusLabels();
            chkConsent.Unchecked += (s, e) => UpdateStatusLabels();
            lblConsent.MouseLeftButtonUp += (s, e) => { if (!isBusy) chkConsent.IsChecked = chkConsent.IsChecked != true; };
            btnViewTerms.Click += (s, e) =>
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
                MessageBox.Show(win, msg, title, MessageBoxButton.OK, MessageBoxImage.Information);
            };
            btnToggleLog.Click += (s, e) =>
            {
                bool show = logPanel.Visibility != Visibility.Visible;
                logPanel.Visibility = show ? Visibility.Visible : Visibility.Collapsed;
                UpdateLogToggleText();
            };

            btnInstall.Click += async (s, e) => await RunInstallAsync();
            btnUninstall.Click += async (s, e) => await RunUninstallAsync();

            ApplyLanguage();
            win.Loaded += async (s, e) => await RefreshStatusAsync();
            return win;
        }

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
            if (win.Dispatcher.CheckAccess()) action();
            else win.Dispatcher.Invoke(action);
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
                agFound = File.Exists(AgExe) && File.Exists(System.IO.Path.Combine(AgResources, "app.asar"));
                guardActive = CheckScheduledTaskExists() || File.Exists(KuroLauncherVbs);
                agVersion = "";
                klInstalled = false;

                if (agFound)
                {
                    try
                    {
                        string tempRepack = System.IO.Path.Combine(System.IO.Path.GetTempPath(), "kurolab_status_check.js");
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
                    win.Close();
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
                    string tempRepack = System.IO.Path.Combine(System.IO.Path.GetTempPath(), "kurolab_uninstall.js");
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
                    win.Close();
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
                            sc.TargetPath = System.IO.Path.Combine(Environment.SystemDirectory, "wscript.exe");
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
