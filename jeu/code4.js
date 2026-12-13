gdjs.WinScreenCode = {};
gdjs.WinScreenCode.localVariables = [];
gdjs.WinScreenCode.idToCallbackMap = new Map();
gdjs.WinScreenCode.GDDubrayWinObjects1= [];
gdjs.WinScreenCode.GDDubrayWinObjects2= [];
gdjs.WinScreenCode.GDDubrayWinObjects3= [];
gdjs.WinScreenCode.GDWinRestartObjects1= [];
gdjs.WinScreenCode.GDWinRestartObjects2= [];
gdjs.WinScreenCode.GDWinRestartObjects3= [];
gdjs.WinScreenCode.GDWinExitObjects1= [];
gdjs.WinScreenCode.GDWinExitObjects2= [];
gdjs.WinScreenCode.GDWinExitObjects3= [];


gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects = Hashtable.newFrom({"WinRestart": gdjs.WinScreenCode.GDWinRestartObjects2, "WinExit": gdjs.WinScreenCode.GDWinExitObjects2});
gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects = Hashtable.newFrom({"WinRestart": gdjs.WinScreenCode.GDWinRestartObjects2, "WinExit": gdjs.WinScreenCode.GDWinExitObjects2});
gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects = Hashtable.newFrom({"WinRestart": gdjs.WinScreenCode.GDWinRestartObjects2, "WinExit": gdjs.WinScreenCode.GDWinExitObjects2});
gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects = Hashtable.newFrom({"WinRestart": gdjs.WinScreenCode.GDWinRestartObjects2, "WinExit": gdjs.WinScreenCode.GDWinExitObjects2});
gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects = Hashtable.newFrom({"WinRestart": gdjs.WinScreenCode.GDWinRestartObjects2, "WinExit": gdjs.WinScreenCode.GDWinExitObjects2});
gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects1ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects1Objects = Hashtable.newFrom({"WinRestart": gdjs.WinScreenCode.GDWinRestartObjects1, "WinExit": gdjs.WinScreenCode.GDWinExitObjects1});
gdjs.WinScreenCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].returnVariable(gdjs.WinScreenCode.GDWinRestartObjects2[i].getVariables().get("Cible")).setNumber(1);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].returnVariable(gdjs.WinScreenCode.GDWinExitObjects2[i].getVariables().get("Cible")).setNumber(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.WinScreenCode.GDWinExitObjects2 */
/* Reuse gdjs.WinScreenCode.GDWinRestartObjects2 */
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].returnVariable(gdjs.WinScreenCode.GDWinRestartObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].returnVariable(gdjs.WinScreenCode.GDWinExitObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.WinScreenCode.GDWinExitObjects2 */
/* Reuse gdjs.WinScreenCode.GDWinRestartObjects2 */
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].returnVariable(gdjs.WinScreenCode.GDWinRestartObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].returnVariable(gdjs.WinScreenCode.GDWinExitObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].setScale((gdjs.WinScreenCode.GDWinRestartObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.WinScreenCode.GDWinRestartObjects2[i].getVariables().get("Cible"))) - (gdjs.WinScreenCode.GDWinRestartObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].setScale((gdjs.WinScreenCode.GDWinExitObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.WinScreenCode.GDWinExitObjects2[i].getVariables().get("Cible"))) - (gdjs.WinScreenCode.GDWinExitObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.WinScreenCode.GDWinExitObjects2 */
/* Reuse gdjs.WinScreenCode.GDWinRestartObjects2 */
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.WinScreenCode.GDWinExitObjects2 */
/* Reuse gdjs.WinScreenCode.GDWinRestartObjects2 */
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinScreenCode.GDWinRestartObjects2.length;i<l;++i) {
    if ( gdjs.WinScreenCode.GDWinRestartObjects2[i].getVariableString(gdjs.WinScreenCode.GDWinRestartObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.WinScreenCode.GDWinRestartObjects2[k] = gdjs.WinScreenCode.GDWinRestartObjects2[i];
        ++k;
    }
}
gdjs.WinScreenCode.GDWinRestartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.WinScreenCode.GDWinExitObjects2.length;i<l;++i) {
    if ( gdjs.WinScreenCode.GDWinExitObjects2[i].getVariableString(gdjs.WinScreenCode.GDWinExitObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.WinScreenCode.GDWinExitObjects2[k] = gdjs.WinScreenCode.GDWinExitObjects2[i];
        ++k;
    }
}
gdjs.WinScreenCode.GDWinExitObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.WinScreenCode.GDWinExitObjects2 */
/* Reuse gdjs.WinScreenCode.GDWinRestartObjects2 */
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects2ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24509284);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "MenuMove.wav", 1, false, 18, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DubrayWin"), gdjs.WinScreenCode.GDDubrayWinObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.WinScreenCode.mapOfGDgdjs_9546WinScreenCode_9546GDWinRestartObjects1ObjectsGDgdjs_9546WinScreenCode_9546GDWinExitObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinScreenCode.GDDubrayWinObjects1.length;i<l;++i) {
    if ( gdjs.WinScreenCode.GDDubrayWinObjects1[i].getOpacity() == 255 ) {
        isConditionTrue_0 = true;
        gdjs.WinScreenCode.GDDubrayWinObjects1[k] = gdjs.WinScreenCode.GDDubrayWinObjects1[i];
        ++k;
    }
}
gdjs.WinScreenCode.GDDubrayWinObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.WinScreenCode.GDWinExitObjects1 */
/* Reuse gdjs.WinScreenCode.GDWinRestartObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setString((gdjs.RuntimeObject.getVariableString(((gdjs.WinScreenCode.GDWinExitObjects1.length === 0 ) ? ((gdjs.WinScreenCode.GDWinRestartObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.WinScreenCode.GDWinRestartObjects1[0].getVariables()) : gdjs.WinScreenCode.GDWinExitObjects1[0].getVariables()).get("Action"))));
}
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects1[i].setScale(1.25);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


};gdjs.WinScreenCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Restart");
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(16).getChild("Lives").setNumber(3);
}
{runtimeScene.getGame().getVariables().getFromIndex(16).getChild("GameOver").setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(16).getChild("Checkpoint").setNumber(0);
}
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 80);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Stage", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Exit");
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 80);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Title", true);
}
}

}


};gdjs.WinScreenCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(4).getAsString(), null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24523396);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Restart");
}
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects2.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects2[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, "B", null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24524996);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Exit");
}
{for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


};gdjs.WinScreenCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DubrayWin"), gdjs.WinScreenCode.GDDubrayWinObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects1);
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 40);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("");
}
{for(var i = 0, len = gdjs.WinScreenCode.GDDubrayWinObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDDubrayWinObjects1[i].setOpacity(0);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects1[i].setOpacity(0);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].setOpacity(0);
}
}
{for(var i = 0, len = gdjs.WinScreenCode.GDDubrayWinObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDDubrayWinObjects1[i].getBehavior("Tween").addObjectOpacityTween("SceneFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects1[i].getBehavior("Tween").addObjectOpacityTween("SceneFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].getBehavior("Tween").addObjectOpacityTween("SceneFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 100);
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Collectibles2.ogg", 81, false, 100, 1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MusiqueMenu");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "MusiqueMenu") >= 1.45;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24500916);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/musique_niveau_aurec3_redux.ogg", 100, true, 13.37, 1);
}
}

}


{


gdjs.WinScreenCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "r");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24513396);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Restart");
}
{for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24513980);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Exit");
}
{for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24517044);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DubrayWin"), gdjs.WinScreenCode.GDDubrayWinObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinExit"), gdjs.WinScreenCode.GDWinExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinRestart"), gdjs.WinScreenCode.GDWinRestartObjects1);
{for(var i = 0, len = gdjs.WinScreenCode.GDDubrayWinObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDDubrayWinObjects1[i].getBehavior("Tween").removeTween("SceneFadeIn");
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects1[i].getBehavior("Tween").removeTween("SceneFadeIn");
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].getBehavior("Tween").removeTween("SceneFadeIn");
}
}
{for(var i = 0, len = gdjs.WinScreenCode.GDDubrayWinObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDDubrayWinObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 400, false);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinRestartObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinRestartObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 400, false);
}
for(var i = 0, len = gdjs.WinScreenCode.GDWinExitObjects1.length ;i < len;++i) {
    gdjs.WinScreenCode.GDWinExitObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 400, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() != "");
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setSoundOnChannelVolume(runtimeScene, 80, Math.max(0, gdjs.evtTools.sound.getSoundOnChannelVolume(runtimeScene, 80) - 250 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DubrayWin"), gdjs.WinScreenCode.GDDubrayWinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinScreenCode.GDDubrayWinObjects1.length;i<l;++i) {
    if ( gdjs.WinScreenCode.GDDubrayWinObjects1[i].getBehavior("Tween").exists("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.WinScreenCode.GDDubrayWinObjects1[k] = gdjs.WinScreenCode.GDDubrayWinObjects1[i];
        ++k;
    }
}
gdjs.WinScreenCode.GDDubrayWinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinScreenCode.GDDubrayWinObjects1.length;i<l;++i) {
    if ( gdjs.WinScreenCode.GDDubrayWinObjects1[i].getBehavior("Tween").hasFinished("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.WinScreenCode.GDDubrayWinObjects1[k] = gdjs.WinScreenCode.GDDubrayWinObjects1[i];
        ++k;
    }
}
gdjs.WinScreenCode.GDDubrayWinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24519732);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.WinScreenCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


gdjs.WinScreenCode.eventsList2(runtimeScene);
}


};

gdjs.WinScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WinScreenCode.GDDubrayWinObjects1.length = 0;
gdjs.WinScreenCode.GDDubrayWinObjects2.length = 0;
gdjs.WinScreenCode.GDDubrayWinObjects3.length = 0;
gdjs.WinScreenCode.GDWinRestartObjects1.length = 0;
gdjs.WinScreenCode.GDWinRestartObjects2.length = 0;
gdjs.WinScreenCode.GDWinRestartObjects3.length = 0;
gdjs.WinScreenCode.GDWinExitObjects1.length = 0;
gdjs.WinScreenCode.GDWinExitObjects2.length = 0;
gdjs.WinScreenCode.GDWinExitObjects3.length = 0;

gdjs.WinScreenCode.eventsList3(runtimeScene);
gdjs.WinScreenCode.GDDubrayWinObjects1.length = 0;
gdjs.WinScreenCode.GDDubrayWinObjects2.length = 0;
gdjs.WinScreenCode.GDDubrayWinObjects3.length = 0;
gdjs.WinScreenCode.GDWinRestartObjects1.length = 0;
gdjs.WinScreenCode.GDWinRestartObjects2.length = 0;
gdjs.WinScreenCode.GDWinRestartObjects3.length = 0;
gdjs.WinScreenCode.GDWinExitObjects1.length = 0;
gdjs.WinScreenCode.GDWinExitObjects2.length = 0;
gdjs.WinScreenCode.GDWinExitObjects3.length = 0;


return;

}

gdjs['WinScreenCode'] = gdjs.WinScreenCode;
