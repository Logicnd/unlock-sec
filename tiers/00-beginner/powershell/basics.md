# PowerShell basics

PowerShell is the built-in Windows command-line shell. A shell is a text window where you type a command, press Enter, and Windows runs it and prints the result as text. It is the same computer and the same files as File Explorer, just controlled by typing instead of clicking.

A command is a named instruction, such as `Get-Location`. A flag, also called a parameter in PowerShell, is an extra option you add to a command to change what it does. Flags usually start with a dash, for example `-Name`. Every flag used below is explained where it first appears.

## How to open PowerShell on Windows

Use any one of these:

1. Press the Windows key, type `PowerShell`, then click **Windows PowerShell** in the results.
2. Right-click the Start button, then click **Terminal** or **Windows PowerShell**, depending on your Windows version.
3. Press `Win + X`, then choose **Terminal** or **Windows PowerShell** from the menu.

A window opens with a prompt like this:

```text
PS C:\Users\YourName>
```

`PS` means PowerShell. `C:\Users\YourName` is the folder you are currently in. The `>` means PowerShell is waiting for you to type. Type a command after the `>` and press Enter.

You do not need administrator rights for anything in this guide. If Windows asks for permission, you have probably clicked the admin version by mistake. Close it and open the normal one.

## Get-Help: ask PowerShell how a command works

`Get-Help` prints the built-in instructions for a command. This is the most important habit in this guide: when you meet a new command, read its help first.

```powershell
Get-Help Get-Location
```

That prints a short description, the correct way to type the command, and its flags.

Useful variations:

```powershell
Get-Help Get-ChildItem -Examples
```

`-Examples` is a flag that shows worked examples of the command instead of the full manual.

```powershell
Get-Help Get-ChildItem -Full
```

`-Full` shows the complete help, including every flag.

## Get-Command: find commands that exist

`Get-Command` lists commands PowerShell knows about. Use it when you half-remember a name.

```powershell
Get-Command Get-*
```

`Get-*` means "any command starting with `Get-`". The `*` is a wildcard: it matches any text. Many PowerShell commands follow a Verb-Noun pattern, such as `Get-Location` (verb: get, noun: location) or `New-Item` (verb: new, noun: item).

To check one exact command exists and see where it comes from:

```powershell
Get-Command ipconfig
```

## Get-Location (`pwd`): where am I?

`Get-Location` prints the folder you are currently in. Your current folder matters because commands act on it by default.

```powershell
Get-Location
```

Example output:

```text
Path
----
C:\Users\YourName
```

`pwd` is a short alias for the same command. An alias is a nickname that runs the full command.

```powershell
pwd
```

Both do exactly the same thing. Learn the full name first, then use the alias once it makes sense.

## Set-Location (`cd`): move to another folder

`Set-Location` changes your current folder. `cd` is its alias, short for "change directory". A directory is just a folder; the two words mean the same thing.

Move into your Documents folder:

```powershell
Set-Location C:\Users\YourName\Documents
```

Replace `YourName` with your real Windows username. A path is the address of a file or folder, written as folders separated by backslashes, starting from a drive letter such as `C:`.

Shortcuts that save typing:

```powershell
cd ~
```

`~` means your home folder, usually `C:\Users\YourName`.

```powershell
cd ..
```

`..` means the folder one level up from where you are now.

```powershell
cd \
```

`\` means the top of the current drive, for example `C:\`.

After moving, run `Get-Location` to confirm where you landed.

## Get-ChildItem (`ls` / `dir`): list what is in a folder

`Get-ChildItem` lists the files and folders inside your current folder. `ls` and `dir` are aliases for it.

```powershell
Get-ChildItem
```

Example output:

```text
    Directory: C:\Users\YourName

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----        19/12/2026     18:00                Documents
d-----        19/12/2026     18:00                Downloads
-a----        19/12/2026     18:00            128 notes.txt
```

How to read it:

- `Mode` describes the type. `d` at the start means directory (folder). `-a` means a normal file.
- `LastWriteTime` is when it was last changed.
- `Length` is the file size in bytes. Folders show no length.
- `Name` is the file or folder name.

List a different folder without moving into it:

```powershell
Get-ChildItem C:\Users\YourName\Downloads
```

List only text files in the current folder:

```powershell
Get-ChildItem *.txt
```

`*.txt` means "any name ending in `.txt`". The part after the dot, such as `.txt`, is the file extension. It tells Windows what kind of file it is.

## New-Item: create a file or folder

`New-Item` creates a new file or folder.

Create an empty text file in your current folder:

```powershell
New-Item -Name notes.txt -ItemType File
```

- `-Name` is the flag for the name of the new item.
- `-ItemType` is the flag for what kind of item to create. `File` means a file.

Create a folder:

```powershell
New-Item -Name practice -ItemType Directory
```

`Directory` means folder. Then move into it and confirm:

```powershell
cd practice
Get-Location
```

If the file or folder already exists, PowerShell prints an error and changes nothing. That is normal and safe.

## Get-Content: read a text file

`Get-Content` prints the contents of a text file in the PowerShell window. It does not open an editor and it does not change the file.

```powershell
Get-Content notes.txt
```

If the file is empty, nothing prints. That means it worked; there was just nothing inside.

Read a file in another folder by giving its full path:

```powershell
Get-Content C:\Users\YourName\Documents\notes.txt
```

Only use `Get-Content` on text files, such as `.txt`, `.md`, or `.log`. Running it on a program or image prints unreadable characters and teaches you nothing.

## Get-ComputerInfo: basic facts about your PC

`Get-ComputerInfo` prints a long list of facts about your own computer: Windows version, manufacturer, model, memory, and more.

```powershell
Get-ComputerInfo
```

It prints a lot. That is expected. Scroll up to read it, or ask for just a few facts:

```powershell
Get-ComputerInfo -Property WindowsProductName, WindowsVersion, CsManufacturer, CsModel
```

`-Property` is the flag that limits the output to the named facts, separated by commas:

- `WindowsProductName` — your Windows edition, such as Windows 11 Home.
- `WindowsVersion` — the Windows version number.
- `CsManufacturer` — who made the PC.
- `CsModel` — the model name.

This is your own machine's information. It is safe to read, but think before sharing a full dump publicly, because it can include your computer name and other identifying details.

## ipconfig /all: your network connection details

`ipconfig` is an older Windows command that still works in PowerShell. It shows your network adapters (the parts of your PC that connect to Wi-Fi or a cable) and their settings.

```powershell
ipconfig /all
```

`/all` is a flag in the older style, starting with a slash instead of a dash. It means "show all details, not just the summary".

The lines that matter most for a beginner:

- **IPv4 Address** — your PC's address on your home network, for example `192.168.1.50`. IPv4 is the common version of the IP address system. This local address only works inside your home network.
- **Default Gateway** — usually your router's address, for example `192.168.1.1`. The gateway is the door your PC sends traffic through to reach the internet.
- **DNS Servers** — the servers your PC asks to translate website names, such as `example.com`, into IP addresses. DNS is the Domain Name System, the internet's phone book.
- **Physical Address** — your network adapter's hardware address, also called a MAC address. It identifies that adapter on your local network.

Your local IPv4 address, gateway, and DNS servers are normal to see and useful for troubleshooting. Do not post your full `ipconfig /all` output publicly without checking it first, because it identifies your setup.

## Typing faster: Tab, Up arrow, Ctrl + C

Three keys save beginners a lot of pain:

- **Tab** completes names. Type `Get-Loc` then press Tab and PowerShell fills in `Get-Location`. Press Tab again to cycle through other matches. It also completes folder and file names after `cd` and `Get-Content`.
- **Up arrow** brings back commands you already ran, newest first. Down arrow goes forward again. Use this instead of retyping.
- **Ctrl + C** stops a command that is stuck or printing forever. It returns you to the prompt. Nothing is damaged by stopping a Tier 0 command this way.

## When you see red error text

Errors print in red and look alarming. They are usually harmless. Read the first line only: it names the problem in plain words, such as a file that does not exist or a name spelled wrong. The lines after it are detail for experts. Fix the spelling or the path, then run the command again. A failed Tier 0 command changes nothing.

## Paths with spaces need quotes

If a folder name contains a space, wrap the whole path in quotes so PowerShell treats it as one address:

```powershell
cd "C:\Users\YourName\My Documents"
```

Without quotes, PowerShell sees two separate words and gets confused.

## Practice run

Do these in order, typing each command yourself:

1. Open PowerShell.
2. `Get-Location` — where are you?
3. `Get-ChildItem` — what is in that folder?
4. `New-Item -Name practice -ItemType Directory` — make a practice folder.
5. `cd practice` then `Get-Location` — confirm you moved.
6. `New-Item -Name notes.txt -ItemType File` — make an empty file.
7. `Get-ChildItem` — see your new file listed.
8. `Get-Content notes.txt` — read it. Empty output is correct.
9. `cd ~` — go back home.
10. `ipconfig /all` — find your IPv4 Address, Default Gateway, and DNS Servers.

## Command summary

| Command | Alias | What it does |
| --- | --- | --- |
| `Get-Help` | — | Show instructions for a command |
| `Get-Command` | — | Find commands that exist |
| `Get-Location` | `pwd` | Show your current folder |
| `Set-Location` | `cd` | Move to another folder |
| `Get-ChildItem` | `ls`, `dir` | List files and folders |
| `New-Item` | — | Create a file or folder |
| `Get-Content` | — | Print a text file |
| `Get-ComputerInfo` | — | Show facts about your PC |
| `ipconfig /all` | — | Show network connection details |

## Next

- [Browser features](../browsers/features.md)
- [Tier 0 overview](../README.md)
