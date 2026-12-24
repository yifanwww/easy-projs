# Copy this file to $PROFILE.CurrentUserCurrentHost (%USERPROFILE%\Documents\PowerShell\Microsoft.PowerShell_profile.ps1).

[Console]::InputEncoding = [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

Import-Module posh-git

oh-my-posh init pwsh --config ~/AppData/Local/Programs/oh-my-posh/themes/yifanwww.omp.json | Invoke-Expression

fnm env --use-on-cd --version-file-strategy=recursive --shell power-shell | Out-String | Invoke-Expression
