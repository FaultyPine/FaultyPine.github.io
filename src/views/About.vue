<template>
  <div style="margin-bottom: 80px;">
    <h1>Grayson Clark</h1>

    <div class="intro">
      <div class="paragraph">

        <div style="margin-top: 40px;">
          I'm currently employed as a <strong>Game Engine Programmer</strong>. 
          You can reach me at <a href="mailto:gclark1013@gmail.com">gclark1013@gmail.com</a> or <router-link to="/contact">through one of these</router-link>.
          <br><br>
          <router-link to="/resume">Click me to see my resume</router-link>
          <br><br>
          The following are some projects I've made or heavily contributed to:
        </div>

        <div class="projects">
          <ProjectsList v-bind:projects="projects" />
        </div>

        <h2><u>Education</u></h2>

        <h3>University: 2020-2024</h3>
        <div>Graduated from Indiana University Bloomington with a major in Computer Science and a specialization in Game Development</div>

        <h3>High School Diploma: 2016 - 2020</h3>
        <div>Graduated from Deerfield High School</div>

        <h2><u>Extras</u></h2>
        <div>
          <h3>Soccer</h3>
          <div>Played since I was 7. Midfielder. Still play pickup games on Sundays!</div>

          <h3>Volleyball</h3>
          <div>Libero/defender. Been into Beach volleyball lately</div>

          <h3>Reading</h3>
          <div>Love me some fantasy books. Currently reading the Stormlight Archive by Brandon Sanderson.</div>

        </div>
      </div>

      <div class="photo">
        <img src="img/avatar.png" alt="My Avatar" width="250" height="250" /> 
      </div>
    </div>

    <div style="clear:both"></div>

  </div>
</template>

<script lang="ts">
import Vue from "vue";
import ProjectsList from "@/components/ProjectsList.vue";
import gameProjectsData from "@/data/GameProjectsData.ts";
//import SkillRate from "@/components/SkillRate.vue";

export default Vue.extend({
  name: "About",
  components: {
    ProjectsList,
    //SkillRate,
  },
  data: function () {
    return {
      projects: gameProjectsData,
    };
  },
});
</script>

<style scoped>
.paragraph {
  max-width: 700px;
  margin-bottom: 20px;
}

.games_list {
    list-style: none
}

.photo {
  margin-top: 50px;
  text-align: center;
}

.projects {
  margin-top: 30px;
  margin-bottom: 50px;
}

@media only screen and (min-width: 620px){
  .paragraph {
    float: left;
  }

  .photo {
    float: left;
    padding: 10px;
    padding-left: 80px;
  }
}

</style>
