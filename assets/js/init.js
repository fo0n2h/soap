// update current SOAP version here
const soapv = "1.2.0";
const thisEnv = window.location.origin;

const templates = {};
const controllers = {};
const views = {};

let textStore = {
    qs : {},
    ros : {},
}

// set up progress tracking
let currentState = {
  // which number in the section queue are we?
  sectionC: 0,
  // which section's data is in use?
  sectionQ: null,
  // which number in the question queue are we?
  questionC: 0,
  // which question's data is in use?
  questionQ: null,
  // position in section
  questionP: 0,
  // which answers have been given for which questions?
  answers: [],
  // list of exclusions, updated on every submission and checked on every question load
  exclusions: []
}

let sections = [];
let questionsList = [];

// for storing the storeAs names and values
let dict = {};
// for storing the team-content names and values
let teamContent = [];

// for storing the orgName when it's entered on the home page
let homeName = "";

// for holding the end result
let policyText = [];
let appendixText = [];
let output;

// language handling: available content files are content/{lang}-content.json
const soapLangs = ['en', 'fr'];

function getLang(){
  var stored = null;
  try { stored = localStorage.getItem('soap-lang'); } catch (e) {}
  if (soapLangs.indexOf(stored) !== -1) { return stored; }
  var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return soapLangs.indexOf(nav) !== -1 ? nav : 'en';
}

const soapLang = getLang();
const soapLocale = soapLang === 'fr' ? 'fr-FR' : 'en-GB';

function setLang(lang){
  try { localStorage.setItem('soap-lang', lang); } catch (e) {}
  window.location.href = '/';
}

// shortcuts to the interface texts stored in the content file
function uiText(){ return textStore.ros[0]; }

// "a, b and c" in the current language
function joinList(arr){
  if (arr.length < 2) { return arr.join(''); }
  return arr.slice(0, -1).join(', ') + ' ' + uiText().questionsInterface.concatenateList + ' ' + arr[arr.length - 1];
}

// fill the static parts of index.html (elements with data-i18n / data-i18n-title / data-i18n-alt)
function applyStaticText(){
  var index = uiText().index;
  var lookup = function(path){
    return path.split('.').reduce(function(o, k){ return o ? o[k] : undefined; }, index);
  };
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var v = lookup(el.getAttribute('data-i18n'));
    if (v !== undefined) { el.innerHTML = v; }
  });
  document.querySelectorAll('[data-i18n-title]').forEach(function(el){
    var v = lookup(el.getAttribute('data-i18n-title'));
    if (v !== undefined) { el.title = v; }
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function(el){
    var v = lookup(el.getAttribute('data-i18n-alt'));
    if (v !== undefined) { el.alt = v; }
  });
  document.documentElement.lang = soapLang;
  document.title = index.meta.pageTitle;
  // language switch shows the other language
  var other = soapLang === 'fr' ? 'en' : 'fr';
  var sw = document.getElementById('langSwitch');
  if (sw) {
    sw.textContent = other.toUpperCase();
    sw.title = index.nav.langTitle;
    sw.onclick = function(e){ e.preventDefault(); setLang(other); };
  }
}

async function loadContentFromJSON(lang) {
    const response = await fetch(`${thisEnv}/content/${lang}-content.json`);
    const json = await response.json();
        textStore.qs = json.qs;
        textStore.ros = json.ros;
    buildTheQuestionsQueue(textStore.qs);
}

window.onload = function(){
//  document.querySelector('#no-js').remove();
    
    loadContentFromJSON(soapLang).then(()=>{
        applyStaticText();
//        buildMobileMenu(sections);        
        window.addEventListener(
              "hashchange",
              function(){utils.router()}
        );
        utils.router();    
//        setUpFeedback();
    });

};

// initialise counters with the first section and question, this is updated at the end of questions and sections

function buildTheQuestionsQueue(qjson){
    //  list of sections
    sections = [qjson.section0, qjson.section1, qjson.section2, qjson.section3, qjson.section4, qjson.section5, qjson.section6, qjson.section7];
    // loop through and create list of questions
    // for each of the sections
    for (var i = 0; i < sections.length; i++) {
      // get the section data
      tmpContent = sections[i];
      // for each of the questions in that section
      for (var j = 0; j < tmpContent.length; j++) {
        // push the id to the queue
        questionsList.push(tmpContent[j].id);
      }
    }
    startProgress(sections[0], questionsList[0]);
}

function startProgress(startingSection, startingQuestion){
  currentState.sectionQ = startingSection;
  currentState.questionQ = startingQuestion;
}


