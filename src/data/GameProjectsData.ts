import ProjectData from '@/data/ProjectData.ts'

export default [
    new ProjectData("project-brawlback", "Brawlback", "img/projects/brawlback_logo.png", 
    `
    <div class="paragraph">
     <strong>Brawlback</strong> is a <i>W.I.P.</i> service comprised of a modification for Super Smash Bros Brawl as well as a fork of the <a href="https://dolphin-emu.org/">Dolphin Emulator</a>.
     <br/>The main technical features I implemented are a implementation of rollback netcode, 
          a <a href="https://github.com/FaultyPine/dolphin/blob/main/Source/Core/Core/PowerPC/Jit64Common/EmuCodeBlock.cpp#L150">modification to the emulator's JIT to track and "rewind" dirty memory pages</a>, and systems involved to rollback (go backward in time) and resimulate (jump forward in time) the game.
     <br/>
     </div>

    <div class="paragraph center">
        <iframe border=0 frameborder=0 height=600 width=550
        src="https://twitframe.com/show?url=https%3A%2F%2Ftwitter.com%2FFaultyPine%2Fstatus%2F1492884963515064322"></iframe>
    
    </div>

    <div class="paragraph">
        Main features :
        <ul>
        <li>Rollback Netcode</li>
        <li>Integrated Matchmaking</li>
        </ul>
    </div>

    `, "#23bd69", true, false),

    new ProjectData("project-UltimateModShop", "UltimateModShop", "img/projects/ums.png", `
    <div class="paragraph">
      <strong>UltimateModShop</strong> was my first larger project I've taken on. It is a homebrew application written in C++, using the <a href="https://github.com/natinusala/borealis">Borealis</a> GUI library written by Natinusala.
      <br/>The aim of the app is to allow users to browse, download, and manage their Smash Ultimate mods all directly on their switch.
      <br/>
      
      <figure>
          <img class="pc-screenshot" src="img/projects/ums_loading_screenshot.png" alt="UMS screenshot" />
          <figcaption>Loading screen</figcaption>
      </figure>
      <figure>
          <img class="pc-screenshot" src="img/projects/ums.png" alt="UMS screenshot" />
          <figcaption>Main menu where users can browse recently posted mods</figcaption>
      </figure>
      <figure>
          <img class="pc-screenshot" src="img/projects/ums_mod_download_screenshot.png" alt="UMS screenshot" />
          <figcaption>Menu where users can see the mod description, title, images, and other metadata.</figcaption>
      </figure>
      <figure>
          <img class="pc-screenshot" src="img/projects/ums_screenshot_installed.png" alt="UMS screenshot"/>
          <figcaption>This is where users can see their currently installed mods. They can toggle then on and off, and uninstall them as well.</figcaption>
      </figure>

      <div class="paragraph center">
        <figure>
            <a href="https://github.com/FaultyPine/UltimateModShop"> <img class="pc-screenshot" src="img/projects/ums_shop_icon.jpg" alt="UMS Shop Icon" /> </a>
            <figcaption>You can find the source code here</figcaption>
        </figure>

        </div>
    `, "#c10606", false, true),

new ProjectData("project-tinyengine", "Tiny Engine", "img/projects/tinyengine.png", `
    <div class="paragraph">
        My first hobby engine. Implemented shader effects, core engine tech, and made a small game in it.
        <figure>
            <img class="pc-screenshot" src="img/projects/tinyengine.png" />
            <figcaption>simple test scene</figcaption>
        </figure>  
        <figure>
            <img class="pc-screenshot" src="img/projects/tinyengine-potp.png"/>
            <figcaption>Part of the Pack game screenshot</figcaption>
        </figure>  
        <figure>
            <img class="pc-screenshot" src="img/projects/tinyengine-quadtree.png"/>
            <figcaption>Quadtree impl</figcaption>
        </figure>  
        <figure>
            <img class="pc-screenshot" src="img/projects/tinyengine-sketchoutline.png"/>
            <figcaption>Sketch/outline effect</figcaption>
        </figure>  

    `, "#095296", false, true),

    new ProjectData("project-UnityShaderExperimentation", "Unity Shader Experimentation", "img/projects/unity_logo.png", `
    <div class="paragraph">
        Just some little Unity projects that I used to learn about shaders.
    </div>
    <div class="paragraph center">
        <iframe border=0 frameborder=0 height=600 width=550
        src="https://twitframe.com/show?url=https%3A%2F%2Ftwitter.com%2FFaultyPine%2Fstatus%2F1451765398517559296"></iframe>
    </div>


    <div class="paragraph center">
    
    <video width="420" height="340" autoplay>
        <source src="img/projects/cartoon_water.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>
    
    <video width="420" height="340" autoplay>
        <source src="img/projects/darker_water.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>

    <video width="420" height="340" autoplay>
        <source src="img/projects/nice_water.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>

    <video width="420" height="340" autoplay>
        <source src="img/projects/scanner.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>

    <video width="420" height="340" autoplay>
        <source src="img/projects/stick_guy_wiggle.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>

    </div>
    `, "#5a78af", false, false),

    new ProjectData("project-GameJams", "Game Jam(s)", "img/projects/game_dev_icon.png", `
    <div class="paragraph">
        
    </div>

    <div class="paragraph center">
        <figure>
            <a href="https://github.com/Grayson-Clark/C220-GameJam"> <img class="pc-screenshot" src="img/projects/purrgatory_screenshot.png" alt="Purrgatory Screenshot/Link" /> </a>
            <figcaption>Purrgatory</figcaption>
        </figure>

    </div>
    `, "#383838", false, false),

    new ProjectData("project-BOTWMechanics", "BOTW Mechanic Recreation", "img/projects/botw_mechanic_thumbnail.png", `
    <div class="paragraph">
    This was a Unity project where I recreated some mechanics from the game <i>The Legend of Zelda: Breath of the Wild</i>.
    <br/>You can find the github repository for this project <a href="https://github.com/FaultyPine/BOTW-Mechanic-Recreation">here</a>.
    </div>
    
    <video width="720" height="440" autoplay>
        <source src="img/projects/botw_mechanic_showcase.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>

    <video width="720" height="440" autoplay>
        <source src="img/projects/botw_magnesis_wip.mp4" type="video/mp4">
        Your browser does not support loading mp4 videos.
    </video>

    <div class="paragraph">
        Main features :
        <ul>
        <li>Cel Shading</li>
        <li>Stasis Rune</li>
        <li>Magnesis Rune (Unfinished)</li>
        </ul>
    </div>

    `, "#e80fb7", false, false),

    new ProjectData("project-SSBUModding", "Smash Ultimate Modding", "img/projects/ssbu_modding_icon.png", `
    <div class="paragraph">
        I have made quite a few Smash Ultimate Mods. Some of them are shown below, and the rest can be found<br/>
        on my <a href="https://gamebanana.com/members/1696347">gamebanana page</a>.
    </div>

    <iframe border=0 frameborder=0 height=600 width=550
        src="https://twitframe.com/show?url=https%3A%2F%2Ftwitter.com%2FFaultyPine%2Fstatus%2F1314734513935843328"></iframe>
    
    <iframe border=0 frameborder=0 height=600 width=550
        src="https://twitframe.com/show?url=https://twitter.com/FaultyPine/status/1311490716095438850"></iframe>
    

    <div class="paragraph center">
        <figure>
            <a href="https://github.com/FaultyPine/SSBU_Twitch_Integration"> <img class="pc-screenshot" src="img/projects/ssbu_twitch_integration.png" alt="SSBU Twitch Integration Thumbnail" /> </a>
            <figcaption>Smash Ultimate Twitch Integration</figcaption>
        </figure>
        <figure>
            <a href="https://gamebanana.com/mods/38888"> <img class="pc-screenshot" src="img/projects/hdr_thumbnail.jpg" alt="HDR Thumbnail" /> </a>
            <figcaption>HewDraw Remix - An Overhaul mod to Smash Ultimate that adds new content and mechanics.</figcaption>
        </figure>
        <figure>
            <a href="https://gamebanana.com/mods/38831"> <img class="pc-screenshot" src="img/projects/l_cancel_thumbnail.jpg" alt="L-Cancel Mod Thumbnail" /> </a>
            <figcaption>L-Cancel Mod. Enables players get better combos with more precise button presses/timings.</figcaption>
        </figure>
        <figure>
            <a href="https://gamebanana.com/tuts/13439"> <img class="pc-screenshot" src="img/projects/ssbu_code_edit_guide_thumbnail.jpg" alt="Code Edits Guide Thumbnail" /> </a>
            <figcaption>A step-by-step guide for beginners to guide them through the process of creating Code Mods in Smash</figcaption>
        </figure>
    </div>
    `, "#e48246", false, true),

    new ProjectData("project-SmallTools", "Small Tools", "img/projects/tool.webp", `
    <div class="paragraph">
      While modding, (like in game development) building tools to do things for you is an invaluable skill.
      <br/>Here are some of the public tools I have made.
      
      <div class="paragraph center">
        <figure>
            <a href="https://github.com/FaultyPine/HeapRegionDiffGenerator"> <img class="pc-screenshot" src="img/projects/python.webp" alt="Python Icon" /> </a>
            <figcaption>'HeapRegionDiffGenerator' - A tool to generate and parse differences in memory between two binary files</figcaption>
        </figure>

        </div>
      <div class="paragraph center">
        <figure>
            <a href="https://github.com/FaultyPine/Salty-to-Skyline-ACMD-Porting-Script"> <img class="pc-screenshot" src="img/projects/python.webp" alt="Python Icon" /> </a>
            <figcaption>'Salty-to-Skyline-ACMD-Porting-Script' - A tool that takes in C++ "SaltySD ACMD" code, and outputs Rust "ACMD" code. (ACMD stands for Animation CoMmanD, and is the internal scripting language in the Super Smash Bros series)</figcaption>
        </figure>

        </div>
    `, "#c10606", false, false),

    new ProjectData("project-HDRInstaller", "HDR-Installer", "img/projects/hdr_installer_icon.jpg", `
    <div class="paragraph">
      The <strong>HDR Installer</strong> is a (now deprecated) homebrew application for the Nintendo Switch written in C++ that downloads the mod HewDraw Remix and any of it's addons.
      <br/>Developers of the mod also have the option of providing their github token, which can be used to download features that are currently in development.
      <br/>This project was my foray into C++, and it was a great learning experience!
      
      <div class="paragraph center">
        <figure>
            <a href="https://github.com/FaultyPine/HDR-Installer-Homebrew"> <img class="pc-screenshot" src="img/projects/hdr_installer_icon.jpg" alt="HDR Installer Icon" /> </a>
            <figcaption>You can find the source code here</figcaption>
        </figure>

        </div>
    `, "#c10606", false, false),

    
    new ProjectData("project-Solary", "Solary", "img/projects/solary.png", `
    <div class="paragraph">
        A game built in Unity that accurately simulates a solar system with procedurally generated planets.
    </div>
    <div class="paragraph center">
    <iframe height="167" frameborder="0" src="https://itch.io/embed/1317215" width="552"><a href="https://faultypine.itch.io/solary">Solary by PiNE</a></iframe>
    </div>

    `, "#5a78af", false, false),

    new ProjectData("wave-function-impl", "Wave Function Collapse Implementation", "img/projects/wfc.png", `
    <div class="paragraph">
        Researched and implemented the Wave Function Collapse algorithm. Watch it generate random permutations <a href="https://github.com/FaultyPine/WaveFunctionCollapseVisualizer/blob/master/wfc.gif">here!</a>
    </div>
    `, "#5a78af", false, false),

];
