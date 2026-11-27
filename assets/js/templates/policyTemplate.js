templates.policyTemplate = function(data){
  var docContent = compileDoc(true, true);
  output = docContent;
  var pp = uiText().policyPage;
  var resources = textStore.ros[0].background[0].links;
  var links = "<div><p>"+pp.resourcesIntro+"</p>";
  for (var r = 0; r<resources.length; r++){
    links += `<a href="`+resources[r].url+`" target="_blank" class="btn btn-seco" title="`+pp.resourceBtnLabel+` `+resources[r].name+`">`+resources[r].name+`</a>`;
  }
  txt = '<button class="btn btn-prim pink-border-glow" onclick="downloadPolicy(\'plain\')"><i class="fas fa-download"></i> '+pp.textPolicyLabel+' (.txt)</button>';
  editTxt = '<button class="btn btn-prim pink-border-glow" onclick="downloadPolicy(\'plain\', true)"><i class="fas fa-download"></i> '+pp.editPolicyLabel+' (.txt)</button>';
  md = '<button class="btn btn-prim pink-border-glow" onclick="downloadPolicy(\'markdown\')"><i class="fas fa-download"></i> '+pp.markdownPolicyLabel+' (.md)</button>';
  html = '<button class="btn btn-prim pink-border-glow" onclick="downloadPolicy(\'html\')"><i class="fas fa-download"></i> '+pp.htmlPolicyLabel+' (.html)</button>';
  var content =
    `<div class="qContainer contain">
      <div id="policy-dl" class="window pink-border-glow">
        <h3>`+pp.policyHeading+`</h3>
        <div class="dlBtnWrapper">
          <p>`+pp.policyPreFormat+`</p>
        <div>`+ txt + md + html + `</div>
      </div>
      </div>
      <div id="policy-edit" class="window pink-border-glow">
        <h3>`+pp.editPolicyHeading+`</h3>
        <div>
          <p>`+pp.editPolicyInstruction+`</p>
          <textarea class="policyHolder">`+docContent.plain+`</textarea>
          <button class="btn btn-seco" onclick="resetChanges()">
            <i class="fas fa-redo"></i> `+pp.resetPolicy+`
          </button>
          `+editTxt+`
        </div>
      </div>
      <div class="window pink-border-glow">
        <h3>`+pp.feedbackHeading+`</h3>
        <div>
          <p>`+pp.feedbackInstruction+`</p>
          <a class="btn btn-seco" href="https://feedback024968.typeform.com/to/ykpDnElo" target="_blank" title="`+pp.feedbackTitle+`">`+pp.feedbackBtnLabel+`</a>
        </div>
      </div>
      <div id="resources" class="window pink-border-glow">
        <h3>`+pp.resourcesHeading+`</h3>`
        +links+`</div>
      </div>
      <div id="policy-reset" class="window pink-border-glow">
        <h3>`+pp.resetHeading+`</h3>
        <div>
          <p>`+pp.resetInstruction+`</p>
          <button id="reset" onclick="clearData()" class="btn btn-seco">
            <i class="fas fa-redo"></i> `+pp.resetBtnLabel+`
          </button>
        </div>
      </div>
      </div>`;
  return content;
};
