# VPS Sim: walkthrough

What each Mission asks you to do, in order. It tells you **where** to work and **what** you're aiming for, but not the exact commands or answers: that's what the hints in the Missions window are for.

Remember to **export your save to OneDrive** at the end of every lesson (💾 Save → Export save file…).

Not sure which command to use? The **command reference** at the end of the student guide lists every command the sim understands.

---

## Mission 1: Provision

*Rent a server and connect to it.* (IaaS)

1. **Create a VPS.** In HLC Cloud, choose a plan and create your server. The **Standard** plan is a good choice, because later Missions need its memory. Wait until it says Running.
2. **Connect with PuTTY as root.** Copy the IP address and root password from HLC Cloud. Accept the host key the first time you connect.
3. **Look around.** Answer three questions about your server: how many CPU cores it has, how much memory it has, and how big its disk is. Find each answer with a command, then type it in the Missions window.

**Think about:** do the numbers match the plan you paid for? Why are some a little smaller?

---

## Mission 2: Harden

*Make your server safe to leave on the internet.*

1. **Update the server.** Refresh the package lists, then install the upgrades.
2. **Add your own user** and put them in the sudo group.
3. **Test the new user from a second PuTTY window.** Keep the root window open while you do this, just in case.
4. **Run a command with sudo** as your new user.
5. **Stop root logging in over SSH.** Edit the SSH settings file with nano, then make the change take effect. Changing the file isn't enough on its own.
6. **Allow SSH through the firewall.** Only allow what you need.
7. **Turn the firewall on**, then check that a **new** PuTTY window can still connect.

**Stretch:** make an SSH key in PuTTYgen and log in with it, then turn off password logins.

**Think about:** what would happen if you turned the firewall on before allowing SSH? What if you closed every window?

*Tickets T1 and T6 unlock.*

---

## Mission 3: Containers

*Run software in containers with Docker.* From now on, work as your own user, not root.

1. **Install Docker** using its install script.
2. **Run the hello-world container.** Read the error carefully if it doesn't work.
3. **Run nginx** (a web server) in the background, with port 80 published.
4. **Visit your server's IP in the Browser.** You should see the nginx welcome page.
5. **Question:** you never allowed port 80 through the firewall, yet the page loads. Why?
6. **Question:** what kernel version does the container report? Compare it with the server's.

**Think about:** what's the difference between a virtual machine and a container?

---

## Mission 4: Deploy

*Use a platform (Dokploy) to put a real website live.* (PaaS)

1. **Install Dokploy.** If the installer complains, read why. Something from Mission 3 might be in the way.
2. **Open the Dokploy panel** in the Browser on port 3000 and create your admin account.
3. **Create a project and an Application** using the `brightside-bakery` code from GitHub, then deploy it.
4. **Give the app a domain and open it.** It will show a database error. That's expected: read what it says.
5. **Add a MySQL database** to the same project and deploy it.
6. **Give the app the database details** in its Environment settings, redeploy, and load the site. You should see the bakery's menu with your name at the bottom.

**Think about:** what did Dokploy do for you that you did by hand in Mission 3?

*Tickets T2 to T5 unlock.*

---

## Mission 5: Go public

*Give your site a proper name and a padlock, and lock down the panel.*

Your own domain is shown at the top of **HLC Cloud → DNS**.

1. **Add a DNS record** in HLC Cloud pointing a name (such as `bakery`) at your server's IP.
2. **Open your site over HTTPS with a padlock.** Add the full name to your app in Dokploy with HTTPS on. If the certificate failed, think about why, and ask Dokploy to try again.
3. **Question:** why must the DNS record exist before HTTPS can work?
4. **Give the Dokploy panel its own HTTPS name**, so you no longer need port 3000.
5. **Close port 3000.** Remember what you learned in Mission 3 about Docker and the firewall.
6. **Question:** who is responsible for keeping Ubuntu on your VPS patched?

**Think about:** so far, what did HLC Cloud look after, and what was your job?

*Ticket T11 unlocks.*

---

## Mission 6: Monitor

*Watch how your server is doing, without showing the whole internet.*

1. **Run Netdata** (a monitoring dashboard) in a container, publishing port 19999.
2. **Open the dashboard** in the Browser.
3. **Question:** which container is using the most memory? Type its name exactly.
4. **Question:** why shouldn't this dashboard be open to everyone?
5. **Publish Netdata so only the server itself can reach it.** The firewall won't do this for you.
6. **Open the dashboard on your PC through an SSH tunnel**, set up in PuTTY. Keep that PuTTY window open while you use it.

**Think about:** what does the tunnel do that a firewall rule can't?

*Ticket T7 unlocks.*

---

## Mission 7: Data

*Look inside your database and make a backup.*

1. **Run Adminer** (a database tool) so that only the server can reach it.
2. **Log in to Adminer through a tunnel** as the Brightside database's own user. If it can't find the database, think about where Adminer is running and what it can see.
3. **Question:** what time does the bakery open on Sundays? The answer is in the database.
4. **Export a backup** of the database to your PC.
5. **Question:** why keep a copy of the backup off the server?

**Think about:** what would you lose if the server disappeared tomorrow?

*Ticket T8 unlocks, and HLC Cloud gets a Hosting tab.*

---

## Mission 8: Mail

*Set up email for the bakery on HLC's managed hosting.* This is a server HLC runs for you, with no SSH.

1. **Order managed hosting** in HLC Cloud.
2. **Log in to the control panel** and add your domain.
3. **Create a mail account**, such as `orders`.
4. **Add the DNS records** the panel lists, then read Jordan's email in webmail.
5. **Reply to Jordan and get it delivered.** If it bounces, read the bounce message: it tells you what's missing.
6. **Question:** what do SPF and DKIM let a receiving server check?
7. **Create a backup** from the control panel.
8. **Question:** who keeps the mail server patched?

**Think about:** compare your VPS with managed hosting. What did you have to do on each, and what did HLC do for you?

*Tickets T9 and T10 unlock.*

---

## Tickets

Optional jobs for when you finish early. Take one at a time from the Tickets inbox. Read the email, find the cause, fix it.

| Ticket | Unlocks after | The customer says… |
|---|---|---|
| T1 | Mission 2 | "I can't connect any more" |
| T6 | Mission 2 | "Someone is hammering our login" |
| T2 | Mission 4 | "The site won't load" |
| T3 | Mission 4 | "Our logo has vanished" |
| T4 | Mission 4 | "Deploys keep failing" |
| T5 | Mission 4 | "Site says database error again" |
| T11 | Mission 5 | "Every page just says 404" |
| T7 | Mission 6 | "The site is really slow" |
| T8 | Mission 7 | "Our products have vanished" |
| T9 | Mission 8 | "Customers say their emails to us bounce" |
| T10 | Mission 8 | "I deleted an important email" |

**Tip:** the first fix you think of isn't always right. Find out what's actually wrong first: check services, containers, logs, disk space and backups.

**Stuck?** Open **Messages** and ask Jordan. He'll tell you where to look first, and show you the fix if you ask again.
