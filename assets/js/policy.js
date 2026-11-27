// File for all the policy-related functions

// function which takes two boolean values which determine which document is needed
function compileDoc(p,a){
  var doc = {
    plain: "",
    markdown: "",
    html: ""
  };
  // create the temporary values
  var tempPolicy = [];
  var tempGeneralA = [];
  var tempReviewA = [];
  var tempTipsA = [];

  var contextP = [];
  var deviceP = [];
  var commsP = [];
  var acctsP = [];
  var incResP = [];
  var travelP = [];
  var envP = [];
  var networkP = [];
  var appContent = {
    general: [],
    review: [],
    tips: [],
    links: []
  };
  var routineDoc = [];

  // what is the first q in the answers array?
  var prevQ = 0;

  // for each of the answer references
  for (var i = 0; i < currentState.answers.length; i++){
    // get quick ref for answers
    aRef = currentState.answers[i].a;
    // get quick ref for question number
    qRef = currentState.answers[i].q;
    // set up question name
    var thisQ = 'q'+qRef;
    // search for the relevant data using the answer reference
    for (var j = 0; j < sections.length; j++){
      // store if the data is found
      var found = sections[j].find(ans => ans.id === thisQ);
      // if there's data
      if (found){
        switch (true) {
          // questions 0-5 are for context
          case qRef < 6:
            contextP = getPolicyContent(qRef, prevQ, aRef, contextP, found);
            // if we need the appendix and routines too
            if (a) {
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found); // TODO: instead of repeating this is should just be a function call each time
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // add case for teaming name & pos @ 9
          // questions 6-8 are for devices
          case qRef < 9:
            deviceP = getPolicyContent(qRef, prevQ, aRef, deviceP, found);
            // if we need the appendix and routines too
            if (a) {
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // questions 9-12 are for comms
          case qRef < 13:
            commsP = getPolicyContent(qRef, prevQ, aRef, commsP, found);
            // if we need the appendix and routines too
            if (a) {
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // question 13 is inc resp
          case qRef < 14:
            incResP = getPolicyContent(qRef, prevQ, aRef, incResP, found);
            break;
          // questions 14-19 are for accounts
          case qRef < 20:
            acctsP = getPolicyContent(qRef, prevQ, aRef, acctsP, found);
            // if we need the appendix and routines too
            if (a) {
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // question 20 is for inc resp
          case qRef < 21:
            incResP = getPolicyContent(qRef, prevQ, aRef, incResP, found);
            break;
          // add case for inserting Backups heading @ 22
          // questions 22-26 are for devices
          case qRef < 27:
            deviceP = getPolicyContent(qRef, prevQ, aRef, deviceP, found);
            // if we need the appendix and routines too
            if (a) {
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // question 27 is for inc resp
          case qRef < 28:
            incResP = getPolicyContent(qRef, prevQ, aRef, incResP, found);
            break;
          // add case for teaming name & pos @ 33
          // questions 28-33 are for travel
          case qRef < 34:
            travelP = getPolicyContent(qRef, prevQ, aRef, travelP, found);
            // if we need the appendix and routines too
            if (a) {
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // question 34 is for inc resp
          case qRef < 35:
            incResP = getPolicyContent(qRef, prevQ, aRef, incResP, found);
            break;
          // questions 35-41 are for environmental security
          case qRef < 42:
            envP = getPolicyContent(qRef, prevQ, aRef, envP, found);
            // if we need appendix and routines
            if (a){
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // question 42 is for inc resp
          case qRef < 43:
            incResP = getPolicyContent(qRef, prevQ, aRef, incResP, found);
            break;
          // questions 43-47 are for network security
          case qRef < 48:
            networkP = getPolicyContent(qRef, prevQ, aRef, networkP, found);
            // if we need appendix and routines
            if (a){
              appContent = getAppendixContent(qRef, prevQ, aRef, appContent, found);
              routineDoc = getRoutineEntry(qRef, prevQ, aRef, routineDoc, found);
            }
            break;
          // question 48 is for inc resp
          case qRef <49:
            incResP = getPolicyContent(qRef, prevQ, aRef, incResP, found);
            break;
          default:
            console.log(qRef + ' not found');
        }
      }
    }
    // store this question's ID for comparison in the next loop
    prevQ = qRef;
  }

  var pp = uiText().policyPage;
  var cats = pp.docCategories;
  var appCats = pp.appendexCategories;
  // policy areas in display order, same indexes as the team policy areas
  var areaContent = [deviceP, commsP, acctsP, travelP, envP, networkP];

  doc.plain = pp.docHeading+'\n\n'+pp.docSubHead+' '+dateStamp()+'\n\n'+contextP.join('\n');
  doc.markdown = '# '+pp.docHeading+' \n#### '+pp.docSubHead+' '+dateStamp()+'\n\n'+contextP.join('\n');
  doc.html = '<!DOCTYPE html><html lang="'+soapLang+'"><head><meta charset="utf-8"><title>'+pp.docHeading+' '+dateStamp()+'</title></head><body><h1>'+pp.docHeading+'</h1><h4>'+pp.docSubHead+' '+dateStamp()+'</h4><p>'+contextP.join('</p><p>')+'</p>';

  for (var ar = 0; ar < areaContent.length; ar++){
    if (areaContent[ar].length > 0){
      doc.plain += '\n\n'+cats[ar]+'\n' + areaContent[ar].join('\n');
      doc.markdown += '\n\n### '+cats[ar]+' \n' + areaContent[ar].join('\n');
      doc.html += '<h3>'+cats[ar]+'</h3><p>' + areaContent[ar].join('</p><p>')+'</p>';
    }
  }
  if (incResP.length > 0){
    doc.plain += '\n\n'+cats[6]+'\n' + incResP.join('\n\n');
    doc.markdown += '\n\n### '+cats[6]+'\n' + incResP.join('\n\n');
    doc.html += '<h3>'+cats[6]+'</h3><p>' + incResP.join('</p><p>')+'</p>';
  }

  // if appendix is requested, join the policy, appendix and routines arrays together, and add the team-specific policies
  if (a) {
    doc.plain += '\n\n'+pp.appendixHeading+'\n';
    doc.markdown += '\n\n## '+pp.appendixHeading+'\n';
    doc.html += '<h2>'+pp.appendixHeading+'</h2>';
    if (appContent.general.length > 0){
      doc.plain += '\n\n'+appCats[0]+'\n- ' + appContent.general.join('\n- ');
      doc.markdown += '\n\n### '+appCats[0]+' \n\n* ' + appContent.general.join('\n* ');
      doc.html += '<h3>'+appCats[0]+'</h3><ul><li>' + appContent.general.join('</li><li>')+'</li></ul>';
    }
    if (appContent.review.length > 0){
      doc.plain += '\n\n'+appCats[1]+'\n- ' + appContent.review.join('\n- ');
      doc.markdown += '\n\n### '+appCats[1]+' \n\n- [ ] ' + appContent.review.join('\n- [ ] ');
      doc.html += '<h3>'+appCats[1]+'</h3><ol><li>' + appContent.review.join('</li><li>')+'</li></ol>';
    }
    if (appContent.tips.length > 0){
      doc.plain += '\n\n'+appCats[2]+'\n- ' + appContent.tips.join('\n- ');
      doc.markdown += '\n\n### '+appCats[2]+' \n\n* ' + appContent.tips.join('\n* ');
      doc.html += '<h3>'+appCats[2]+'</h3><ul><li>' + appContent.tips.join('</li><li>')+'</li></ul>';
    }
    if (appContent.links.length > 0){
      doc.plain += '\n\n'+appCats[3]+' \n- ' + appContent.links.join('\n- ');
      doc.markdown += '\n\n### '+appCats[3]+' \n\n* ' + appContent.links.join('\n* ');
      doc.html += '<h3>'+appCats[3]+'</h3><ul><li>' + appContent.links.join('</li><li>')+'</li></ul>';
    }
    if (routineDoc.length > 0){
      doc.plain += '\n\n'+appCats[4]+' \n+ ' + routineDoc.join('\n+ ');
      doc.markdown += '\n\n## '+appCats[4]+' \n\n* ' + routineDoc.join('\n* ');
      doc.html += '<h2>'+appCats[4]+'</h2><ul><li>' + routineDoc.join('</li><li>')+'</li></ul>';
    }
  }
  doc.plain += '\n\n'+pp.legalNote+' \n\n'+pp.builtWith+soapv;
  doc.markdown += '\n\n#### *'+pp.legalNote+'* \n\n##### '+pp.builtWith+soapv;
  doc.html += '<h4>'+pp.legalNote+'</h4><h5>'+pp.builtWith+' '+soapv+'</h5></body></html>';

  var teamPolicies = [];
  // for each of the teams in teamContent
  for (var t=0; t<teamContent.length; t++){
    // if there are selected areas for this team
    if (teamContent[t].areas.length > 0){

      // get the area numbers
      areas = teamContent[t].areas;

      // add the contextP
      pText = '\n\n'+teamContent[t].name + '\n\n'+pp.docHeading+'\n\n'+pp.docSubHead+' '+dateStamp()+'\n\n'+contextP.join('\n');
      mText = '\n\n# '+teamContent[t].name + '\n## '+pp.docHeading+' \n#### '+pp.docSubHead+' '+dateStamp()+'\n\n'+contextP.join('\n');
      hText = '<h1>'+teamContent[t].name+'</h1><h2>'+pp.docHeading+'</h2><h4>'+pp.docSubHead+' '+dateStamp()+'</h4><p>'+contextP.join('</p><p>')+'</p>';

      // for each of the optional areas, add the area title and the corresponding policy text in each format
      for (var ta = 0; ta < areas.length; ta++){
        var ai = areas[ta];
        if (ai >= 0 && ai < areaContent.length){
          pText += '\n\n'+cats[ai]+'\n' + areaContent[ai].join('\n');
          mText += '\n\n### '+cats[ai]+' \n' + areaContent[ai].join('\n');
          hText += '<h3>'+cats[ai]+'</h3><p>' + areaContent[ai].join('</p><p>')+'</p>';
        } else {
          console.log(ai);
        }
      }
      // then add any other default content
      if (incResP.length > 0){
        pText += '\n\n'+cats[6]+'\n' + incResP.join('\n\n');
        mText += '\n\n### '+cats[6]+'\n' + incResP.join('\n\n');
        hText += '<h3>'+cats[6]+'</h3><p>' + incResP.join('</p><p>')+'</p>';
      }
      // and push the team policies to the array
      teamPolicies.push({
        "team":teamContent[t].name,
        "plain": pText,
        "markdown": mText,
        "html": hText,
      });
    }
  }
  for (var tm=0; tm<teamPolicies.length; tm++){
    // get the content of each team pushed
    doc.plain += teamPolicies[tm].plain;
    doc.markdown += teamPolicies[tm].markdown;
    doc.html += teamPolicies[tm].html;
  }

  output = doc;
  return doc;
}


// function to replace temporary placeholder text in policy
function replaceStr(string) {
  var editedStr = string;
  // for each of the stored keys
  for (var key in dict){
    // lists of answers become "a, b and c" in the current language (dict itself is left untouched)
    var value = Array.isArray(dict[key]) ? joinList(dict[key]) : dict[key];
    var regexKey = key.replace('[', '\\[').replace(']', '\\]');
    var regex = new RegExp(regexKey, 'gi');
    // check if that key exists in the string and replace it with value from dict
    editedStr = editedStr.replace(regex, function(){ return value; });
  }
  // if string contains items that start [date+
  if (editedStr.match(/\[date\+[\.\d]+\]/g)){
    // grab all instances in this string
    dates = editedStr.match(/\[date\+[\.\d]+\]/g);
    // for each instance
    for (var d = 0; d < dates.length; d++){
      // take the number after the +
      num = dates[d].split('+');
      num = num[1].split(']');
      num = num[0];

      // get the current date
      start = new Date();
      // add the appropriate number of months/years to it
      start.setMonth(start.getMonth()+parseInt(num, 10));

      future = start.getDate();
      var options = {month:'long'};
      future += ' ' + new Intl.DateTimeFormat(soapLocale, options).format(start);
      future += ' ' + start.getFullYear();

      // update the edited string
      editedStr = editedStr.replace(dates[d], future);
    }
  }
  return editedStr;
}

function dateStamp(){
  // get the current date
  var today = new Date();
  // start creating the date stamp
  var fullDate = today.getDate();
  var options = {month:'long'};
  fullDate += ' ' + new Intl.DateTimeFormat(soapLocale, options).format(today);
  fullDate += ' ' + today.getFullYear();
  return fullDate; // is there a way to return date + 3 months (no day)?
}

function clearData(){
  currentState = null;
  dates  = null;
  dict = null;
  output = null;
  qRef = null;
  tmpContent = null;
  window.location.reload(true);
}


// function to download data to a file
function downloadPolicy(type, edit) {
  var data;
  // if we're looking to download an edited policy
  if (edit === true){
    // grab the edited textcontent
    var editedPolicy = document.querySelector('.policyHolder').value;
    // store it in data
    if (editedPolicy !== ""){
      data = editedPolicy;
    } else {
      data = output[type];
    }
  } else {
    // else grab the content from output as usual
    data = output[type];
  }

  var format = 'text/'+type;
  var filename = "SOAP-policy";
  if (type === 'markdown'){
    filename += '.md';
  } else if (type === 'plain'){
    filename += '.txt';
  } else {
    filename += '.'+type;
  }

  var file = makeFile(data, filename, format);

  if (window.navigator.msSaveOrOpenBlob){ // IE10+
      window.navigator.msSaveOrOpenBlob(file, filename);
  } else { // Others
      var a = document.createElement("a"),
              url = URL.createObjectURL(file);
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(function() {
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
      }, 1000);
  }
}

function makeFile(d, n, f){
  try {
    return new File([d], n,{type: f});
  } catch (exception) {
    const blob = new Blob([d], {type: f, name: n});
    return blob;
  }
}

function getPolicyContent(question, previous, answer, policy, content){
  // if it's a new question and there's policyEntry
  if ((question !== previous) && (content.policyEntry !== "")) {
    // edit the policyEntry and push it to the policy
    thisContent = replaceStr(content.policyEntry);
    policy.push(thisContent);
  } else {
    console.log(question + ' is not a new question');
  }

  // TODO: add a case that deals with the first question
  // if q1 isn't answered then the next answered question is being skipped over because it's the same as previous
  // need to check (one-time) if the question is same as previous but has not been processed before

  // if the answer has a policyEntry
  if (content.answers[answer].policyEntry !== ""){
    // edit the policyEntry and push it to the policy
    thisContent = replaceStr(content.answers[answer].policyEntry);
    policy.push(thisContent);
  } else {
    console.log(question + ' does not have an answer-specific entry');
  }
  return policy;
}

function getAppendixContent(question, previous, answer, appDoc, content){
  if ((question !== previous) && (content.appendixEntry !== "")) {
    thisContent = replaceStr(content.appendixEntry);
    appDoc.general.push(thisContent);
  }
  appEntry = content.answers[answer].appendixEntry[0];
  if (appEntry.reviewList.length > 0){
    thisContent = replaceStr(appEntry.reviewList);
    appDoc.review.push(thisContent);
  }
  if (appEntry.tipList.length > 0){
    thisContent = replaceStr(appEntry.tipList);
    appDoc.tips.push(thisContent);
  }
  if (appEntry.linksList.length > 0){
    thisContent = replaceStr(appEntry.linksList);
    appDoc.links.push(thisContent);
  }
  return appDoc;
}

function getRoutineEntry(question, previous, answer, routines, content){
  // if it's a new question and there's a general routine entry
  if ((question !== previous) && (content.routineEntry !== "")) {
    // edit the entry and push it to the doc
    thisContent = replaceStr(content.routineEntry);
    routines.push(thisContent);
  }
  // if the answer has a specific routine entry
  if (content.answers[answer].routineEntry !== ""){
    // edit that entry and push it to the doc
    thisContent = replaceStr(content.answers[answer].routineEntry);
    routines.push(thisContent);
  }
  return routines;
}

function resetChanges(){
  // could also use textContent instead of output here
  document.querySelector('.policyHolder').value = output.plain;
}
