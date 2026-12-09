# VPS Sim command reference

Every command the VPS Sim terminal understands, with the options it supports. Words in CAPITALS are placeholders: swap in your own value. Every valid Ubuntu form of a command is accepted, so a Step passes however you get there.

## How to read this

- **Running as root.** Put `sudo` in front of a command to run it as root; you're asked for your own password, then not again for 15 minutes. `sudo -i` (or `sudo -s`, `sudo su`) opens a root shell, and `sudo -k` forgets the password.
- **Joining commands.** `A | B` sends A's output into B. `A && B` runs B only if A worked, `A || B` only if it failed, and `A ; B` runs both.
- **Files instead of the screen.** `> FILE` writes output to a file, `>> FILE` adds to the end, `2> FILE` captures errors, and `< FILE` feeds a file in. `> /dev/null` throws output away.
- **Shortcuts.** `~` is your home folder, `$HOME` and `$USER` work, and `*` or `?` match file names (`ls *.log`).
- **Not on the server yet.** Some commands (`docker`, `tree`, `htop`) only work once installed. A command the sim doesn't simulate gives `command not found` plus a note on what it would do.

## Commands by Mission

The commands each Mission uses, as a starting point. Look each one up in the tables below, and use the hints in the Missions window for how. Some Steps happen in HLC Cloud, the Browser or Dokploy rather than the terminal.

| Mission | Commands you'll use |
| --- | --- |
| 1 Provision | `nproc`, `free`, `df`, plus `ls`, `ip a`, `uname`, `top` to look around |
| 2 Harden | `apt`, `adduser`, `usermod`, `sudo`, `whoami`, `nano`, `systemctl`, `ufw`. Stretch: `mkdir`, `chmod` and PuTTYgen |
| 3 Containers | `curl \| sh`, `docker run`, `docker ps`, `docker exec`, `uname`, `curl` |
| 4 Deploy | `curl \| sh`, `docker ps`, `docker rm`; the rest is in Dokploy |
| 5 Go public | `docker logs`, `ufw`, `docker service update`; DNS is in HLC Cloud |
| 6 Monitor | `docker run`, `docker stats`, `docker rm`, `curl -I`, and a PuTTY tunnel |
| 7 Data | `docker run`, `docker rm`, `docker network connect`, and a PuTTY tunnel |
| 8 Mail | `dig`; the rest is in HLC Cloud, the control panel and webmail |
| Tickets | `systemctl`, `grep`, `tail`, `cat`, `ufw`, `df`, `docker ps`, `docker start` / `stop` / `restart`, `docker logs`, `docker stats`, `docker system df`, `docker image prune`, `dig` |

## Getting around and files

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `pwd` | Shows which folder you're in | |
| `cd FOLDER` | Moves into a folder | `cd ..` up one, `cd ~` or `cd` home, `cd -` back to the last folder |
| `ls [PATH]` | Lists files | `-l` details, `-a` include hidden files, `-A` hidden but not `.` and `..`, `-h` human-readable sizes (with `-l`) |
| `tree [PATH]` | Shows folders as a tree (install with apt first) | `-a` include hidden files |
| `cat FILE` | Shows what's in a file | `-n` number the lines |
| `touch FILE` | Makes an empty file, or updates its time | |
| `mkdir FOLDER` | Makes a folder | `-p` make parent folders too, `-v` say what was made |
| `cp FROM TO` | Copies a file | `-r` / `-R` copy a folder, `-a` copy everything and keep owners and times, `-p` keep owners and times |
| `mv FROM TO` | Moves or renames | |
| `rm FILE` | Deletes a file | `-r` / `-R` delete a folder, `-f` no errors for missing files |
| `chmod MODE FILE` | Changes permissions | Numbers (`600`, `755`) or letters (`u+x`, `go-w`, `a=r`); `-R` for a whole folder |
| `chown USER[:GROUP] FILE` | Changes the owner | `-R` for a whole folder, `-v` say what changed |
| `echo TEXT` | Prints text | `-n` no new line, `-e` understand `\n` |
| `history` | Lists the commands you've typed | `-c` clears it |
| `clear` | Clears the screen | |

## Text and logs

Each of these reads a file, or the output of another command through a pipe (`sudo cat /var/log/auth.log | grep Failed`).

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `grep PATTERN FILE` | Shows lines that match (case-sensitive) | `-i` ignore case, `-v` lines that don't match, `-n` line numbers, `-c` count matches, `-w` whole words, `-E` extended patterns, `-F` plain text, `-e PATTERN`, `-H` / `-h` show / hide file names |
| `head FILE` | First 10 lines | `-n 20`, `-n20` or `-20` for 20 lines |
| `tail FILE` | Last 10 lines | Same as `head`. `tail -f` isn't simulated |
| `wc FILE` | Counts lines, words and bytes | `-l` lines, `-w` words, `-c` bytes |
| `sort FILE` | Sorts lines | `-n` as numbers, `-r` reverse, `-u` drop repeats |
| `uniq FILE` | Drops repeated neighbouring lines | `-c` count each one (sort first) |

## The server

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `whoami` | Shows which user you are | |
| `id [USER]` | Shows a user's ID and groups | |
| `groups [USER]` | Shows a user's groups | |
| `hostname` | Shows the server's name | `-I` its IP address |
| `uname` | Shows the operating system | `-a` everything, `-r` kernel version, `-n` name, `-m` hardware, `-s`, `-v`, `-o` |
| `nproc` | Counts CPU cores | |
| `free` | Shows memory | `-h` human-readable, `-m` in MiB |
| `df` | Shows disk space | `-h` human-readable |
| `top` | Shows running processes and how busy the server is | |
| `htop` | A friendlier `top` (install with apt first) | |
| `ip a` | Shows network addresses | Also `ip addr`, `ip address show` |
| `ss` | Shows network connections and listening ports | `-t` TCP, `-u` UDP, `-l` listening only, `-n` numbers, `-p` which program (as root): usually `ss -tulpn` |

## Packages

All of these need root (`sudo`), apart from `apt list`. Add `-y` (or `--yes`) to skip the "Do you want to continue?" question.

| Command | What it does |
| --- | --- |
| `apt update` | Refreshes the list of available packages. Run it before upgrading or installing |
| `apt upgrade` | Installs available updates (`full-upgrade` and `dist-upgrade` work too) |
| `apt install PACKAGE …` | Installs software, e.g. `tree`, `htop`, `nginx`, `fail2ban` |
| `apt remove PACKAGE` | Removes software (`purge` also removes its settings) |
| `apt autoremove` | Removes packages nothing needs any more |
| `apt list --upgradable` | Lists packages with updates waiting (`apt list --installed` for everything installed) |
| `apt-get …` | The older form of `update`, `upgrade`, `install`, `remove`, `purge` and `autoremove` (no `list`) |

A package that doesn't exist gives the real `E: Unable to locate package` error.

## Users and permissions

Creating and changing users needs root.

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `adduser NAME` | Creates a user, asking for a password and details | `--gecos ""` skip the details, `--disabled-password` no password |
| `adduser NAME GROUP` | Adds an existing user to a group, e.g. `adduser sam sudo` | |
| `useradd NAME` | Creates a user with no questions and no password | `-m` make a home folder, `-s SHELL` login shell, `-G GROUPS` extra groups |
| `usermod -aG GROUP NAME` | Adds a user to a group, keeping their others | `-G` alone replaces their groups; `--append --groups` is the long form |
| `passwd [NAME]` | Changes your password, or another user's as root | |
| `su NAME` | Switches to another user | `su -` or `su -l` for a full login |
| `sudo COMMAND` | Runs one command as root | `-i` or `-s` root shell, `-k` forget your password |
| `exit` / `logout` | Leaves a `su` or `sudo -i` shell, or closes the session | |

A new group membership (such as `docker`) only takes effect after you log out and back in.

## Services and SSH

The services on the server are `ssh`, plus `docker` and `nginx` once installed. Starting, stopping and enabling need root.

| Command | What it does |
| --- | --- |
| `systemctl status SERVICE` | Shows whether it's running, since when, and its recent log |
| `systemctl start` / `stop` / `restart SERVICE` | Starts, stops or restarts it (`reload`, `reload-or-restart` and `try-restart` work too) |
| `systemctl enable` / `disable SERVICE` | Turns starting at boot on or off |
| `systemctl is-active` / `is-enabled SERVICE` | Answers with one word |
| `service SERVICE status` / `start` / `stop` / `restart` | The older form of the same |
| `sshd -t` | Checks the SSH settings for mistakes (no output means fine) |
| `sshd -T` | Prints every SSH setting in use |
| `nano FILE` | Edits a file, e.g. `sudo nano /etc/ssh/sshd_config` |

A change to `/etc/ssh/sshd_config` only takes effect after `systemctl restart ssh`, and sessions already open stay connected.

## Firewall (ufw)

Every `ufw` command needs root. Rules are checked top to bottom and the first match wins. ufw doesn't filter Docker's published ports.

| Command | What it does |
| --- | --- |
| `ufw status` | Shows whether it's on and the rules (`numbered` adds rule numbers, `verbose` adds the defaults) |
| `ufw enable` / `disable` | Turns the firewall on (it warns about SSH first) / off |
| `ufw allow RULE` | Lets traffic in (see the rule forms below) |
| `ufw deny RULE` | Drops traffic silently |
| `ufw reject RULE` | Refuses traffic with a reply |
| `ufw limit RULE` | Allows, but blocks an address that connects too often |
| `ufw insert NUMBER allow\|deny\|reject\|limit RULE` | Adds a rule at that position instead of at the end |
| `ufw delete NUMBER` | Removes a rule by its number from `status numbered` |
| `ufw delete allow\|deny\|… RULE` | Removes a rule by repeating it |
| `ufw default deny\|allow incoming\|outgoing` | Sets what happens to traffic no rule matches |
| `ufw app list` | Lists named profiles (`OpenSSH`, and `Nginx Full`, `Nginx HTTP`, `Nginx HTTPS` once nginx is installed) |
| `ufw reload` / `ufw version` | Reloads the rules / shows the version |

**Rule forms**

| Form | Example | Meaning |
| --- | --- | --- |
| Port and protocol | `22/tcp`, `53/udp` | That port, that protocol only |
| Port alone | `80` | That port, TCP **and** UDP |
| Service name | `ssh`, `http`, `https`, `mysql` | The standard port for it |
| App profile | `OpenSSH`, `"Nginx Full"` | The ports in the profile |
| From an address | `from 198.51.100.7` | Everything from that address |
| Full form | `proto tcp from ADDRESS to any port 22` | Combine `proto`, `from`, `to` and `port` |

## Network

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `curl URL` | Fetches a web page as the server sees it | `-I` (or `--head`) headers only, `-L` follow redirects, `-f` fail on errors, `-s` quiet, `-S` still show errors, `-o FILE` save to a file |
| `curl -fsSL URL \| sh` | Downloads an install script and runs it, e.g. Docker's or Dokploy's (`\| sudo sh` to run it as root) | `sh -c` isn't simulated |
| `ping ADDRESS` | Checks a machine answers | `-c 4` stop after 4 replies; without it, Ctrl+C stops it |
| `dig NAME` | Looks a name up in DNS | Record types `A` (default), `MX`, `TXT`; `+short` just the answer |

## Docker

Install Docker first. Every `docker` command needs root: use `sudo docker …`, or join the `docker` group and log in again. NAME can be a container's name or the start of its ID.

**Containers**

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `docker run IMAGE` | Starts a new container from an image | `-d` in the background, `--name NAME`, `-p HOST:CONTAINER` publish a port (`-p 127.0.0.1:HOST:CONTAINER` for the server only), `-e KEY=VALUE` setting, `-v` volume, `--restart`, `--rm`, `--network`, `-it` |
| `docker ps` | Lists running containers | `-a` all, including stopped; `-q` IDs only |
| `docker stop` / `start` / `restart NAME` | Stops, starts or restarts a container | |
| `docker rm NAME` | Removes a stopped container | `-f` remove even if running |
| `docker logs NAME` | Shows a container's output | |
| `docker exec NAME COMMAND` | Runs a command inside a container, e.g. `uname -r` | `-i` to feed in a file with `<` |
| `docker stats --no-stream` | Shows each container's CPU and memory once | |

**Images and disk space**

| Command | What it does | Options the sim supports |
| --- | --- | --- |
| `docker images` (or `docker image ls`) | Lists downloaded images | |
| `docker pull IMAGE` | Downloads an image | |
| `docker rmi IMAGE` | Removes an image | `-f` force |
| `docker system df` | Shows how much space images and containers use | |
| `docker image prune` | Removes unused images | `-a` all unused, `-f` no question |
| `docker system prune` | Removes stopped containers and unused images | `-a`, `-f` |

**Networks, services and version**

| Command | What it does |
| --- | --- |
| `docker network ls` | Lists networks |
| `docker network connect` / `disconnect NETWORK NAME` | Joins a container to a network, or takes it off |
| `docker service ls` | Lists Docker services (Dokploy runs as one) |
| `docker service update --publish-rm SPEC` / `--publish-add SPEC NAME` | Removes or adds a service's published port |
| `docker version` / `docker --version` | Shows the Docker version |

## Keys and shortcuts

**In PuTTY**

| Key | What it does |
| --- | --- |
| Select text | Copies it |
| Right-click, Ctrl+V or Shift+Insert | Pastes |
| ↑ / ↓ | Brings back earlier commands in this window |
| Ctrl+C | Stops the running command, or cancels a question |
| Typing a password | Nothing shows, which is normal |

**In nano**

| Key | What it does |
| --- | --- |
| Arrow keys, Home, End, Page Up / Down | Move around |
| Ctrl+O, then Enter | Saves |
| Ctrl+X | Exits (asks Y or N if there are unsaved changes) |
| Ctrl+K / Ctrl+U | Cuts a line / pastes it |
| Ctrl+W | Searches |
| Ctrl+C | Shows where you are |

## Not in the sim

These give `command not found` (or a note) and point you to what to use instead.

| You typed | Use instead |
| --- | --- |
| `vim`, `vi`, `emacs`, `sed` | `nano` |
| `less`, `more` | `cat`, with `head`, `tail` or `grep` |
| `awk`, `cut` | `grep` |
| `find` | `ls` or `ls -la` in the folder you expect |
| `ps`, `kill` | `top`, `systemctl status` / `stop`, `docker ps` / `stop` |
| `uptime` | The first line of `top` |
| `who`, `w`, `last` | `sudo grep Accepted /var/log/auth.log` |
| `journalctl` | `sudo tail /var/log/auth.log`, or `docker logs NAME` |
| `ifconfig`, `netstat` | `ip a`, `ss -tulpn` |
| `traceroute` | `ping` |
| `nslookup`, `host` | `dig`, or HLC Cloud's DNS tab |
| `telnet`, `nc` | `curl`, or `sudo ss -tulpn` |
| `wget` | `curl` |
| `ssh`, `ssh-keygen`, `scp` | PuTTY and PuTTYgen on the desktop; paste text into `nano` |
| `reboot`, `shutdown` | Restart just the service, e.g. `sudo systemctl restart ssh` |
| `iptables` | `ufw` |
| `snap` | `apt` |
| `docker-compose`, `git` | Dokploy does this for you |
| `mysql` | The database's page in Dokploy, or Adminer |
| `certbot` | Tick HTTPS on the domain in Dokploy |
| `fail2ban-client` | `sudo ufw insert 1 deny from ADDRESS` |
| `man`, `which` | The hints in the Missions window |
| `dir`, `cls`, `copy`, `del`, `md`, `ipconfig` (Windows) | `ls`, `clear`, `cp`, `rm`, `mkdir`, `ip a` |
