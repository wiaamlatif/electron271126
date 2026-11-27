# madiCash Windows setup

This Electron app opens the existing PHP application at
`http://localhost:8000/include/connexion.php`. It does not copy or modify the
PHP project, MySQL database, or thermal-printer code, and it does not install
or start PHP, Apache, or MySQL.

Before launching madiCash, keep the current PHP server and MySQL setup running
and make sure the PHP project is served at `http://localhost:8000`.

## Build the Windows installer

On a Windows computer with Node.js installed, run these commands from this
directory:

```powershell
npm.cmd install
npm.cmd run dist:win
```

The installer is written to `dist/madiCash-Setup-1.0.0.exe`.
