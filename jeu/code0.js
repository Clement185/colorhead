gdjs.TitleCode = {};
gdjs.TitleCode.localVariables = [];
gdjs.TitleCode.idToCallbackMap = new Map();
gdjs.TitleCode.GDTitleBG1Objects1= [];
gdjs.TitleCode.GDTitleBG1Objects2= [];
gdjs.TitleCode.GDTitleBG1Objects3= [];
gdjs.TitleCode.GDFadeObjectObjects1= [];
gdjs.TitleCode.GDFadeObjectObjects2= [];
gdjs.TitleCode.GDFadeObjectObjects3= [];
gdjs.TitleCode.GDBoutonStartObjects1= [];
gdjs.TitleCode.GDBoutonStartObjects2= [];
gdjs.TitleCode.GDBoutonStartObjects3= [];
gdjs.TitleCode.GDBoutonCreditsObjects1= [];
gdjs.TitleCode.GDBoutonCreditsObjects2= [];
gdjs.TitleCode.GDBoutonCreditsObjects3= [];
gdjs.TitleCode.GDBoutonExitObjects1= [];
gdjs.TitleCode.GDBoutonExitObjects2= [];
gdjs.TitleCode.GDBoutonExitObjects3= [];


gdjs.TitleCode.eventsList0 = function(runtimeScene) {

};gdjs.TitleCode.eventsList1 = function(runtimeScene) {

};gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects = Hashtable.newFrom({"BoutonStart": gdjs.TitleCode.GDBoutonStartObjects2, "BoutonCredits": gdjs.TitleCode.GDBoutonCreditsObjects2, "BoutonExit": gdjs.TitleCode.GDBoutonExitObjects2});
gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects = Hashtable.newFrom({"BoutonStart": gdjs.TitleCode.GDBoutonStartObjects2, "BoutonCredits": gdjs.TitleCode.GDBoutonCreditsObjects2, "BoutonExit": gdjs.TitleCode.GDBoutonExitObjects2});
gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects = Hashtable.newFrom({"BoutonStart": gdjs.TitleCode.GDBoutonStartObjects2, "BoutonCredits": gdjs.TitleCode.GDBoutonCreditsObjects2, "BoutonExit": gdjs.TitleCode.GDBoutonExitObjects2});
gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects = Hashtable.newFrom({"BoutonStart": gdjs.TitleCode.GDBoutonStartObjects2, "BoutonCredits": gdjs.TitleCode.GDBoutonCreditsObjects2, "BoutonExit": gdjs.TitleCode.GDBoutonExitObjects2});
gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects = Hashtable.newFrom({"BoutonStart": gdjs.TitleCode.GDBoutonStartObjects2, "BoutonCredits": gdjs.TitleCode.GDBoutonCreditsObjects2, "BoutonExit": gdjs.TitleCode.GDBoutonExitObjects2});
gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects1ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects1ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects1Objects = Hashtable.newFrom({"BoutonStart": gdjs.TitleCode.GDBoutonStartObjects1, "BoutonCredits": gdjs.TitleCode.GDBoutonCreditsObjects1, "BoutonExit": gdjs.TitleCode.GDBoutonExitObjects1});
gdjs.TitleCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonStartObjects2[i].getVariables().get("Cible")).setNumber(1);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonCreditsObjects2[i].getVariables().get("Cible")).setNumber(1);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonExitObjects2[i].getVariables().get("Cible")).setNumber(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBoutonCreditsObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonExitObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonStartObjects2 */
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonStartObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonCreditsObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonExitObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBoutonCreditsObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonExitObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonStartObjects2 */
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonStartObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonCreditsObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].returnVariable(gdjs.TitleCode.GDBoutonExitObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].setScale((gdjs.TitleCode.GDBoutonStartObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.TitleCode.GDBoutonStartObjects2[i].getVariables().get("Cible"))) - (gdjs.TitleCode.GDBoutonStartObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].setScale((gdjs.TitleCode.GDBoutonCreditsObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.TitleCode.GDBoutonCreditsObjects2[i].getVariables().get("Cible"))) - (gdjs.TitleCode.GDBoutonCreditsObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].setScale((gdjs.TitleCode.GDBoutonExitObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.TitleCode.GDBoutonExitObjects2[i].getVariables().get("Cible"))) - (gdjs.TitleCode.GDBoutonExitObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBoutonCreditsObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonExitObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonStartObjects2 */
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBoutonCreditsObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonExitObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonStartObjects2 */
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDBoutonStartObjects2.length;i<l;++i) {
    if ( gdjs.TitleCode.GDBoutonStartObjects2[i].getVariableString(gdjs.TitleCode.GDBoutonStartObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDBoutonStartObjects2[k] = gdjs.TitleCode.GDBoutonStartObjects2[i];
        ++k;
    }
}
gdjs.TitleCode.GDBoutonStartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDBoutonCreditsObjects2.length;i<l;++i) {
    if ( gdjs.TitleCode.GDBoutonCreditsObjects2[i].getVariableString(gdjs.TitleCode.GDBoutonCreditsObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDBoutonCreditsObjects2[k] = gdjs.TitleCode.GDBoutonCreditsObjects2[i];
        ++k;
    }
}
gdjs.TitleCode.GDBoutonCreditsObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDBoutonExitObjects2.length;i<l;++i) {
    if ( gdjs.TitleCode.GDBoutonExitObjects2[i].getVariableString(gdjs.TitleCode.GDBoutonExitObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDBoutonExitObjects2[k] = gdjs.TitleCode.GDBoutonExitObjects2[i];
        ++k;
    }
}
gdjs.TitleCode.GDBoutonExitObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBoutonCreditsObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonExitObjects2 */
/* Reuse gdjs.TitleCode.GDBoutonStartObjects2 */
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects2ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23219444);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "MenuMove.wav", 1, false, 18, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BoutonCredits"), gdjs.TitleCode.GDBoutonCreditsObjects1);
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TitleCode.mapOfGDgdjs_9546TitleCode_9546GDBoutonStartObjects1ObjectsGDgdjs_9546TitleCode_9546GDBoutonCreditsObjects1ObjectsGDgdjs_9546TitleCode_9546GDBoutonExitObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.TitleCode.GDBoutonCreditsObjects1 */
/* Reuse gdjs.TitleCode.GDBoutonExitObjects1 */
/* Reuse gdjs.TitleCode.GDBoutonStartObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setString((gdjs.RuntimeObject.getVariableString(((gdjs.TitleCode.GDBoutonExitObjects1.length === 0 ) ? ((gdjs.TitleCode.GDBoutonCreditsObjects1.length === 0 ) ? ((gdjs.TitleCode.GDBoutonStartObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.TitleCode.GDBoutonStartObjects1[0].getVariables()) : gdjs.TitleCode.GDBoutonCreditsObjects1[0].getVariables()) : gdjs.TitleCode.GDBoutonExitObjects1[0].getVariables()).get("Action"))));
}
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects1[i].setScale(1.25);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonCreditsObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonCreditsObjects1[i].setScale(1.25);
}
for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


};gdjs.TitleCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, "B", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23226236);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoutonExit"), gdjs.TitleCode.GDBoutonExitObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Exit");
}
{for(var i = 0, len = gdjs.TitleCode.GDBoutonExitObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


};gdjs.TitleCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Start");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Intro", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Credits");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Credits", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Exit");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


};gdjs.TitleCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FadeObject"), gdjs.TitleCode.GDFadeObjectObjects1);
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 40);
}
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 80);
}
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 0);
}
{for(var i = 0, len = gdjs.TitleCode.GDFadeObjectObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDFadeObjectObjects1[i].setOpacity(0);
}
}
{for(var i = 0, len = gdjs.TitleCode.GDFadeObjectObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDFadeObjectObjects1[i].setPosition(0,0);
}
}
{for(var i = 0, len = gdjs.TitleCode.GDFadeObjectObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDFadeObjectObjects1[i].getBehavior("Resizable").setWidth(gdjs.evtTools.camera.getCameraWidth(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.TitleCode.GDFadeObjectObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDFadeObjectObjects1[i].getBehavior("Resizable").setHeight(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "", 0));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("");
}
{runtimeScene.getGame().getVariables().getFromIndex(16).getChild("Checkpoint").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(16).getChild("Lives").setNumber(3);
}
{runtimeScene.getGame().getVariables().getFromIndex(16).getChild("GameOver").setNumber(0);
}

{ //Subevents
gdjs.TitleCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 100, 13.37);
}

{ //Subevents
gdjs.TitleCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


gdjs.TitleCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(4).getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23222708);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoutonStart"), gdjs.TitleCode.GDBoutonStartObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Start");
}
{for(var i = 0, len = gdjs.TitleCode.GDBoutonStartObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDBoutonStartObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


{


gdjs.TitleCode.eventsList3(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Credits");
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.openURL("https://colorhead.netlify.app/", runtimeScene);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() != "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() != "Credits");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23229452);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FadeObject"), gdjs.TitleCode.GDFadeObjectObjects1);
{for(var i = 0, len = gdjs.TitleCode.GDFadeObjectObjects1.length ;i < len;++i) {
    gdjs.TitleCode.GDFadeObjectObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FadeObject"), gdjs.TitleCode.GDFadeObjectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDFadeObjectObjects1.length;i<l;++i) {
    if ( gdjs.TitleCode.GDFadeObjectObjects1[i].getBehavior("Tween").exists("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDFadeObjectObjects1[k] = gdjs.TitleCode.GDFadeObjectObjects1[i];
        ++k;
    }
}
gdjs.TitleCode.GDFadeObjectObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.TitleCode.GDFadeObjectObjects1.length;i<l;++i) {
    if ( gdjs.TitleCode.GDFadeObjectObjects1[i].getBehavior("Tween").hasFinished("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.TitleCode.GDFadeObjectObjects1[k] = gdjs.TitleCode.GDFadeObjectObjects1[i];
        ++k;
    }
}
gdjs.TitleCode.GDFadeObjectObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23230508);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleCode.eventsList4(runtimeScene);} //End of subevents
}

}


};

gdjs.TitleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.TitleCode.GDTitleBG1Objects1.length = 0;
gdjs.TitleCode.GDTitleBG1Objects2.length = 0;
gdjs.TitleCode.GDTitleBG1Objects3.length = 0;
gdjs.TitleCode.GDFadeObjectObjects1.length = 0;
gdjs.TitleCode.GDFadeObjectObjects2.length = 0;
gdjs.TitleCode.GDFadeObjectObjects3.length = 0;
gdjs.TitleCode.GDBoutonStartObjects1.length = 0;
gdjs.TitleCode.GDBoutonStartObjects2.length = 0;
gdjs.TitleCode.GDBoutonStartObjects3.length = 0;
gdjs.TitleCode.GDBoutonCreditsObjects1.length = 0;
gdjs.TitleCode.GDBoutonCreditsObjects2.length = 0;
gdjs.TitleCode.GDBoutonCreditsObjects3.length = 0;
gdjs.TitleCode.GDBoutonExitObjects1.length = 0;
gdjs.TitleCode.GDBoutonExitObjects2.length = 0;
gdjs.TitleCode.GDBoutonExitObjects3.length = 0;

gdjs.TitleCode.eventsList5(runtimeScene);
gdjs.TitleCode.GDTitleBG1Objects1.length = 0;
gdjs.TitleCode.GDTitleBG1Objects2.length = 0;
gdjs.TitleCode.GDTitleBG1Objects3.length = 0;
gdjs.TitleCode.GDFadeObjectObjects1.length = 0;
gdjs.TitleCode.GDFadeObjectObjects2.length = 0;
gdjs.TitleCode.GDFadeObjectObjects3.length = 0;
gdjs.TitleCode.GDBoutonStartObjects1.length = 0;
gdjs.TitleCode.GDBoutonStartObjects2.length = 0;
gdjs.TitleCode.GDBoutonStartObjects3.length = 0;
gdjs.TitleCode.GDBoutonCreditsObjects1.length = 0;
gdjs.TitleCode.GDBoutonCreditsObjects2.length = 0;
gdjs.TitleCode.GDBoutonCreditsObjects3.length = 0;
gdjs.TitleCode.GDBoutonExitObjects1.length = 0;
gdjs.TitleCode.GDBoutonExitObjects2.length = 0;
gdjs.TitleCode.GDBoutonExitObjects3.length = 0;


return;

}

gdjs['TitleCode'] = gdjs.TitleCode;
