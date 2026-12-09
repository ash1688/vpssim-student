# VPS Sim: student guide

VPS Sim is a pretend computer desktop in your browser. On it you rent a server from a hosting company, connect to it, make it secure, run containers on it, put a website on it, take that website public, monitor it, back up its data and set up its email. Nothing in it is real, so you can't break anything, but everything behaves like the real tools.

## Starting

1. Get the sim from **https://github.com/ash1688/vpssim-student**. Either run `git clone https://github.com/ash1688/vpssim-student.git`, or click **Code → Download ZIP** and extract the whole ZIP.
2. Open the folder and double-click **vps-sim.html**. It opens in your browser. Keep it next to the `webapp` folder.
3. Type your name and press **Start**. Use **the same name every time**: it sets up your own server, IP address and website, which are different from everyone else's.
4. Leave **Start at** on Mission 1 unless your teacher tells you to catch up (see below).

## The desktop

Double-click an icon to open it. You can move, minimise and close windows, and have several open at once.

| Icon | What it is |
|---|---|
| **HLC Cloud** | The hosting company's website. Rent your server here, find its IP address and root password, use the Recovery console, add DNS records, and (later) order managed hosting for email. |
| **PuTTY** | Connects to your server so you can type commands. You can open more than one PuTTY window. |
| **PuTTYgen** | Makes SSH keys (a stretch task in Mission 2). |
| **Browser** | A web browser for visiting your server and the Dokploy panel. |
| **Missions** | Your list of Steps, hints and question boxes. Keep it open. |
| **Tickets** | Optional support jobs from a customer, for when you finish early. |
| **Messages** | Chats with Jordan, a colleague who can help with the ticket you're working on. |

## Missions and Steps

There are eight Missions: **Provision**, **Harden**, **Containers**, **Deploy**, **Go public**, **Monitor**, **Data** and **Mail**. Each one is a list of Steps in the Missions window.

- Work through the Steps **in order**. A Step ticks itself when your server is in the right state. It doesn't matter which valid command you used to get there.
- Some Steps are **questions** (they end in a question mark). Answer them in the **Missions window**, not in the terminal. Use the terminal to find the answer.
- Some Steps are marked **stretch**. They're extra: do them if you have time.
- When a Step ticks, read the note under it. It explains what you just did.

## Hints

If you get something wrong, **💡 Hint available** appears in the Missions window.

- Open it for a nudge in the right direction.
- Get it wrong once more and **💡 Show the command** appears.
- Hints you open are counted on your Progress card, so try the nudge before the command.

Read error messages carefully. They're the same ones you'd see on a real server and they usually tell you what's wrong. Look out for the **?** button in a window's title bar too: it explains the screen you're on.

## Saving your work (important)

College PCs wipe browser data when you log off. The sim saves as you go, but **that save disappears when you log off**.

**At the end of every lesson:**

1. Click **💾 Save** on the taskbar, then **Export save file…**
2. Save the file to your **OneDrive**.

**Next lesson:** on the start screen, press **Load a save file…** and choose that file. You carry on exactly where you left off.

The sim also offers to export when you finish a Mission. Say yes.

## Missed a lesson?

On the start screen, type your name and set **Start at** to the Mission the class is on. Press **Start**. Earlier Missions are done for you and a message explains how to log in.

## Tickets

As you finish Missions, emails from a customer appear in **Tickets**. Each one describes a problem with their server.

- Taking a ticket breaks something on **your** server. Work out what's wrong and fix it.
- You can only work on one ticket at a time.
- If you're stuck, **Abandon** puts things back the way they were.
- A ticket is solved when the problem has gone, however you fixed it.
- Stuck on a ticket? Open **Messages**. Jordan can point you where to look, and show you the fix if you're really stuck. Each time you ask counts as a hint.

## If you get stuck

- **Locked out?** If PuTTY won't connect, keep any PuTTY window that's still open: you can fix things from there. If every window is closed, use the **Recovery console** in HLC Cloud.
- **Typing a password and nothing shows?** That's normal. Passwords never show as you type. Right-click in PuTTY to paste.
- **Command not recognised?** Check the spelling, and whether it needs `sudo` in front.
- **Want a fresh start?** **💾 Save → Start again…** wipes your server. Export first if you might want your progress back.

## Command reference

Every command the sim understands, grouped by what it's for. Words in CAPITALS are placeholders: swap in your own value. Put `sudo` in front of a command to run it as root (you'll be asked for your password).

### Getting around

| Command | What it does |
|---|---|
| `pwd` | Shows which folder you're in |
| `ls` / `ls -la` | Lists files / including hidden ones, with details |
| `cd FOLDER` | Moves into a folder (`cd ..` goes up, `cd ~` goes home) |
| `tree` | Shows folders and files as a tree |
| `clear` | Clears the screen |
| `history` | Lists the commands you've typed |
| `echo TEXT` | Prints text |

### Files

| Command | What it does |
|---|---|
| `cat FILE` | Shows what's in a file |
| `nano FILE` | Edits a file (Ctrl+O then Enter saves, Ctrl+X exits) |
| `touch FILE` | Makes an empty file |
| `mkdir FOLDER` | Makes a folder |
| `cp FROM TO` / `mv FROM TO` | Copies / moves or renames |
| `rm FILE` | Deletes a file (`rm -r` for a folder) |
| `chmod MODE FILE` | Changes who can read, write or run a file, e.g. `chmod 600` |
| `chown USER FILE` | Changes who owns a file |

### Searching text and logs

| Command | What it does |
|---|---|
| `grep WORD FILE` | Shows lines containing a word (it's case-sensitive; `-i` ignores case) |
| `head FILE` / `tail FILE` | Shows the first / last 10 lines (`-n 20` for 20) |
| `wc -l FILE` | Counts lines |
| `sort` / `uniq -c` | Sorts lines / counts repeated lines |
| `A \| B` | A pipe: sends the output of A into B, e.g. `cat FILE \| grep WORD` |

### The server itself

| Command | What it does |
|---|---|
| `whoami` / `id` / `groups` | Shows who you are and which groups you're in |
| `hostname` | Shows the server's name |
| `uname -a` / `uname -r` | Shows the operating system / kernel version |
| `nproc` | Counts CPU cores |
| `free -h` | Shows memory |
| `df -h` | Shows disk space |
| `top` / `htop` | Shows running processes and how busy the server is |
| `ip a` | Shows network addresses |
| `ss -tulpn` | Shows which ports are listening |

### Packages

| Command | What it does |
|---|---|
| `apt update` | Refreshes the list of available packages |
| `apt upgrade` | Installs available updates |
| `apt install PACKAGE` / `apt remove PACKAGE` | Installs / removes software |
| `apt-get …` | The older form of the same commands |

### Users

| Command | What it does |
|---|---|
| `adduser NAME` | Creates a user, asking for a password and details |
| `useradd NAME` | Creates a user with no questions (and no password) |
| `usermod -aG GROUP NAME` | Adds a user to a group |
| `passwd` / `passwd NAME` | Changes a password |
| `su NAME` | Switches to another user |
| `exit` / `logout` | Leaves the current user or closes the session |

### Services

| Command | What it does |
|---|---|
| `systemctl status SERVICE` | Shows whether a service is running |
| `systemctl start / stop / restart SERVICE` | Starts, stops or restarts it |
| `systemctl enable / disable SERVICE` | Turns starting at boot on or off |
| `service SERVICE status` | The older form of the same |
| `sshd -t` | Checks the SSH settings file for mistakes |

### Firewall (ufw)

| Command | What it does |
|---|---|
| `ufw status` / `ufw status numbered` | Shows the rules / with numbers |
| `ufw allow PORT/PROTOCOL` | Allows traffic in, e.g. `ufw allow 443/tcp` (a service name like `OpenSSH` also works) |
| `ufw deny …` | Blocks traffic, e.g. `ufw deny from ADDRESS` |
| `ufw insert NUMBER RULE` | Adds a rule at a position (rules are checked top to bottom) |
| `ufw delete NUMBER` / `ufw delete RULE` | Removes a rule |
| `ufw enable` / `ufw disable` | Turns the firewall on / off |

### Network

| Command | What it does |
|---|---|
| `curl URL` | Fetches a web page (`-I` shows just the headers) |
| `curl -fsSL URL \| sh` | Downloads and runs an install script |
| `ping ADDRESS` | Checks a machine answers (`-c 4` stops after 4; Ctrl+C stops it) |
| `dig NAME` | Looks a name up in DNS (`dig MX NAME +short` for mail records) |

### Docker

| Command | What it does |
|---|---|
| `docker run IMAGE` | Starts a container from an image |
| `docker run -d --name NAME -p HOSTPORT:CONTAINERPORT IMAGE` | …in the background, named, with a published port (`-p 127.0.0.1:…` keeps it on the server only) |
| `docker ps` / `docker ps -a` | Lists running / all containers |
| `docker images` / `docker pull IMAGE` | Lists / downloads images |
| `docker stop / start / restart NAME` | Stops, starts or restarts a container |
| `docker rm NAME` / `docker rm -f NAME` | Removes a container / even if it's running |
| `docker rmi IMAGE` | Removes an image |
| `docker logs NAME` | Shows a container's output |
| `docker exec NAME COMMAND` | Runs a command inside a container (`-i` to feed it a file) |
| `docker stats --no-stream` | Shows each container's CPU and memory |
| `docker system df` / `docker image prune` / `docker system prune` | Shows / frees up disk space |
| `docker network ls` / `docker network connect NETWORK NAME` | Lists networks / joins a container to one |
| `docker service update …` | Changes a Docker service, e.g. its published ports |

### Keys and shortcuts in PuTTY

| Key | What it does |
|---|---|
| Right-click or Ctrl+V | Pastes |
| ↑ / ↓ | Brings back earlier commands |
| Ctrl+C | Stops the command that's running |
