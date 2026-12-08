When your issue is in the site server, the `hax` you installed runs the last published release, not the code you are changing. Change a file, reload, and nothing happens: you were testing someone else's copy. In this page you set up your computer so `hax` runs your own checkout of `haxcms-nodejs`, and you learn to read the line that says which one is running.

<stop-note status="info" title="At a glance"><div slot="message"><ul><li><strong>Read and watch:</strong> about 10 minutes</li><li><strong>Do:</strong> about 45 minutes</li><li><strong>You make:</strong> a local site running your own build of the HAX backend</li><li><strong>You need:</strong> git or GitHub Desktop, Node.js, and the hax command</li><li><strong>Support level:</strong> medium: the goal and the main steps</li></ul></div></stop-note>

Read
----

*   [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs): the Node.js backend that `hax serve` and `hax start` run. Its README explains how it is built.
*   [Contributing to the HAX CLI](https://github.com/haxtheweb/create/blob/main/CONTRIBUTING.md): how to run your own copy of the `hax` command itself.

Do
--

<ddd-steps-list><ddd-steps-list-item step="1" title="See what runs today"><p>Inside your clone of this course, start it and read the line that starts with a gear:</p><code-sample copy-clipboard-button="" type="bash"><template># inside your clone of this course
cd ~/Documents/git/hax-lab
hax serve
# haxcms-nodejs 26.12.0 (bundled with the HAX CLI: ...)</template></code-sample><p><em>Bundled</em> means the copy that came with <code>hax</code> when you installed it. Stop the server with Ctrl+C.</p></ddd-steps-list-item><ddd-steps-list-item step="2" title="Fork, clone and build the backend"><p>Fork <a href="https://github.com/haxtheweb/haxcms-nodejs" rel="noopener noreferrer">haxtheweb/haxcms-nodejs</a> and clone your fork next to your other code. Then build it. <code>hax</code> runs the built files in <code>dist/</code>, not the source in <code>src/</code>:</p><code-sample copy-clipboard-button="" type="bash"><template>cd ~/Documents/git/haxcms-nodejs
npm install
npm run build</template></code-sample></ddd-steps-list-item><ddd-steps-list-item step="3" title="Point hax at your checkout"><p>Save the folder once. Every <code>hax serve</code> and <code>hax start</code> runs it from now on, until you say otherwise:</p><code-sample copy-clipboard-button="" type="bash"><template>hax backend set ~/Documents/git/haxcms-nodejs
hax backend
# haxcms-nodejs 26.12.0 (local checkout: ~/Documents/git/haxcms-nodejs, main@a1b2c3d; chosen by hax backend set)</template></code-sample><p>Only want it for one run? Use <code>hax serve --backend ~/Documents/git/haxcms-nodejs</code>. For one terminal window, set <code>HAXCMS_NODEJS_PATH</code> to the folder instead.</p></ddd-steps-list-item><ddd-steps-list-item step="4" title="Change something and see it"><p>Make a branch for your issue in the backend. Change something small you can see, like a message the server prints when it starts. Then run <code>hax serve</code> in the course again. If you forgot to build, the gear line warns that <code>dist/</code> is older than <code>src/</code>: run <code>npm run build</code> and start again. The branch and commit in the gear line tell you exactly which code you are testing.</p></ddd-steps-list-item><ddd-steps-list-item step="5" title="If it refuses to start"><p>A backend that finds the user name <code>admin</code> with the password <code>admin</code> will not start, and it tells you which <code>.user</code> file it found. It looks for a <code>_config</code> folder from where it starts upward, so the file can belong to another project in a parent folder. The message gives you two choices. Delete that <code>.user</code> file if it is yours, and a new password is made for you. Or, on your own computer only, start anyway with <code>HAXCMS_ALLOW_DEFAULT_CREDS=1 hax serve</code>. The message shows the PowerShell and Command Prompt versions too. Never use that setting on a server other people can reach.</p></ddd-steps-list-item><ddd-steps-list-item step="6" title="Go back to the bundled copy"><p>When your pull request is done, or when you want to check that a bug is in the release and not just on your branch, switch back:</p><code-sample copy-clipboard-button="" type="bash"><template>hax backend clear
# or for one run only
hax serve --backend bundled</template></code-sample></ddd-steps-list-item></ddd-steps-list>

Stuck? Ask your study buddy
---------------------------

Use AI to explain, not to do the work for you. Paste your own code or error with the prompt, read the answer, then close the chat and type the fix yourself. If you can't explain the fix out loud, you don't own it yet.

<multiple-choice question="You changed a file in haxcms-nodejs/src, ran hax serve, and nothing changed. What do you check first?" single-option="" randomize=""><input type="checkbox" value="The gear line: is it your checkout, and does it warn that dist/ is older than src/?" data-correct="true"><input type="checkbox" value="Clear the browser cache and reload"><input type="checkbox" value="Reinstall the hax command"><input type="checkbox" value="Delete the site and make a new one"></multiple-choice>

You're done when
----------------

Journal it
----------

Add a heading for this page to your dev journal (the public Gist you made in Start here) and answer in Markdown:

*   Paste your gear line before and after `hax backend set`.
*   What did you change in the backend, and how did you know it was running?
*   Why does it matter which copy of a program you are testing?