# Node Checkpoint

Small Node.js scripts for common tasks (hello world, password generation, file system, HTTP server, email sending).

## Setup

Install dependencies:

```bash
npm install
```

## Run scripts

```bash
npm run hello
npm run password
npm run fs
npm run server
npm run email
```

If you see `running scripts is disabled on this system` in PowerShell, use `npm.cmd` instead:

```bash
npm.cmd run hello
```

Or run files directly:

```bash
node hello-world.js
node password-generator.js
node file-system.js
node server.js
node email-sender.js
```

## Email sender

`email-sender.js` reads credentials from environment variables:

- `EMAIL_USER` (required): your Gmail address
- `EMAIL_PASS` (required): your Gmail **App Password**
- `EMAIL_TO` (optional): receiver email (if missing, a random email like `user-xxxx@example.com` is generated)

PowerShell example:

```powershell
$env:EMAIL_USER="your-email@gmail.com"
$env:EMAIL_PASS="your-app-password"
$env:EMAIL_TO="receiver-email@gmail.com"
npm.cmd run email
```
