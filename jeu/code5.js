gdjs.LoseScreenCode = {};
gdjs.LoseScreenCode.localVariables = [];
gdjs.LoseScreenCode.idToCallbackMap = new Map();
gdjs.LoseScreenCode.GDDubrayLoseObjects1= [];
gdjs.LoseScreenCode.GDDubrayLoseObjects2= [];
gdjs.LoseScreenCode.GDDubrayLoseObjects3= [];
gdjs.LoseScreenCode.GDLoseRestartObjects1= [];
gdjs.LoseScreenCode.GDLoseRestartObjects2= [];
gdjs.LoseScreenCode.GDLoseRestartObjects3= [];
gdjs.LoseScreenCode.GDLoseExitObjects1= [];
gdjs.LoseScreenCode.GDLoseExitObjects2= [];
gdjs.LoseScreenCode.GDLoseExitObjects3= [];


gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects = Hashtable.newFrom({"LoseRestart": gdjs.LoseScreenCode.GDLoseRestartObjects2, "LoseExit": gdjs.LoseScreenCode.GDLoseExitObjects2});
gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects = Hashtable.newFrom({"LoseRestart": gdjs.LoseScreenCode.GDLoseRestartObjects2, "LoseExit": gdjs.LoseScreenCode.GDLoseExitObjects2});
gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects = Hashtable.newFrom({"LoseRestart": gdjs.LoseScreenCode.GDLoseRestartObjects2, "LoseExit": gdjs.LoseScreenCode.GDLoseExitObjects2});
gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects = Hashtable.newFrom({"LoseRestart": gdjs.LoseScreenCode.GDLoseRestartObjects2, "LoseExit": gdjs.LoseScreenCode.GDLoseExitObjects2});
gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects = Hashtable.newFrom({"LoseRestart": gdjs.LoseScreenCode.GDLoseRestartObjects2, "LoseExit": gdjs.LoseScreenCode.GDLoseExitObjects2});
gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects1ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects1Objects = Hashtable.newFrom({"LoseRestart": gdjs.LoseScreenCode.GDLoseRestartObjects1, "LoseExit": gdjs.LoseScreenCode.GDLoseExitObjects1});
gdjs.LoseScreenCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].returnVariable(gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getVariables().get("Cible")).setNumber(1);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].returnVariable(gdjs.LoseScreenCode.GDLoseExitObjects2[i].getVariables().get("Cible")).setNumber(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.LoseScreenCode.GDLoseExitObjects2 */
/* Reuse gdjs.LoseScreenCode.GDLoseRestartObjects2 */
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].returnVariable(gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].returnVariable(gdjs.LoseScreenCode.GDLoseExitObjects2[i].getVariables().get("Cible")).setNumber(1.1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.LoseScreenCode.GDLoseExitObjects2 */
/* Reuse gdjs.LoseScreenCode.GDLoseRestartObjects2 */
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].returnVariable(gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].returnVariable(gdjs.LoseScreenCode.GDLoseExitObjects2[i].getVariables().get("Cible")).setNumber(1.2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].setScale((gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getVariables().get("Cible"))) - (gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].setScale((gdjs.LoseScreenCode.GDLoseExitObjects2[i].getScaleX()) + ((gdjs.RuntimeObject.getVariableNumber(gdjs.LoseScreenCode.GDLoseExitObjects2[i].getVariables().get("Cible"))) - (gdjs.LoseScreenCode.GDLoseExitObjects2[i].getScaleX())) * Math.min(1, gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) * 14));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].getBehavior("Animation").setAnimationName("Normal");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
/* Reuse gdjs.LoseScreenCode.GDLoseExitObjects2 */
/* Reuse gdjs.LoseScreenCode.GDLoseRestartObjects2 */
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].getBehavior("Animation").setAnimationName("Survol");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.LoseScreenCode.GDLoseExitObjects2 */
/* Reuse gdjs.LoseScreenCode.GDLoseRestartObjects2 */
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseScreenCode.GDLoseRestartObjects2.length;i<l;++i) {
    if ( gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getVariableString(gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.LoseScreenCode.GDLoseRestartObjects2[k] = gdjs.LoseScreenCode.GDLoseRestartObjects2[i];
        ++k;
    }
}
gdjs.LoseScreenCode.GDLoseRestartObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.LoseScreenCode.GDLoseExitObjects2.length;i<l;++i) {
    if ( gdjs.LoseScreenCode.GDLoseExitObjects2[i].getVariableString(gdjs.LoseScreenCode.GDLoseExitObjects2[i].getVariables().get("Action")) == gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(0)) ) {
        isConditionTrue_0 = true;
        gdjs.LoseScreenCode.GDLoseExitObjects2[k] = gdjs.LoseScreenCode.GDLoseExitObjects2[i];
        ++k;
    }
}
gdjs.LoseScreenCode.GDLoseExitObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.LoseScreenCode.GDLoseExitObjects2 */
/* Reuse gdjs.LoseScreenCode.GDLoseRestartObjects2 */
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects2[i].getBehavior("Animation").setAnimationName("Clic");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects2ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24704340);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "MenuMove.wav", 1, false, 18, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DubrayLose"), gdjs.LoseScreenCode.GDDubrayLoseObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LoseScreenCode.mapOfGDgdjs_9546LoseScreenCode_9546GDLoseRestartObjects1ObjectsGDgdjs_9546LoseScreenCode_9546GDLoseExitObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length;i<l;++i) {
    if ( gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].getOpacity() == 255 ) {
        isConditionTrue_0 = true;
        gdjs.LoseScreenCode.GDDubrayLoseObjects1[k] = gdjs.LoseScreenCode.GDDubrayLoseObjects1[i];
        ++k;
    }
}
gdjs.LoseScreenCode.GDDubrayLoseObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.LoseScreenCode.GDLoseExitObjects1 */
/* Reuse gdjs.LoseScreenCode.GDLoseRestartObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setString((gdjs.RuntimeObject.getVariableString(((gdjs.LoseScreenCode.GDLoseExitObjects1.length === 0 ) ? ((gdjs.LoseScreenCode.GDLoseRestartObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.LoseScreenCode.GDLoseRestartObjects1[0].getVariables()) : gdjs.LoseScreenCode.GDLoseExitObjects1[0].getVariables()).get("Action"))));
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects1[i].setScale(1.25);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


};gdjs.LoseScreenCode.eventsList1 = function(runtimeScene) {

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
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 0);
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
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 0);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Title", true);
}
}

}


};gdjs.LoseScreenCode.eventsList2 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24718364);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Restart");
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects2.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects2[i].setScale(1.25);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24720516);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Exit");
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].setScale(1.25);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Select.wav", 1, false, 15, 1);
}
}

}


};gdjs.LoseScreenCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DubrayLose"), gdjs.LoseScreenCode.GDDubrayLoseObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects1);
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 40);
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].setAnimation(gdjs.randomInRange(0, 3));
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("");
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].setOpacity(0);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects1[i].setOpacity(0);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].setOpacity(0);
}
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].getBehavior("Tween").addObjectOpacityTween("SceneFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects1[i].getBehavior("Tween").addObjectOpacityTween("SceneFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].getBehavior("Tween").addObjectOpacityTween("SceneFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 500, false);
}
}
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets/colorhead/son/game_over.ogg", 0, false, 35, 1);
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
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MusiqueMenu");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "MusiqueMenu") >= 4.3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24695468);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/musique_niveau_aurec3_redux.ogg", 100, true, 17.82, 1);
}
}

}


{


gdjs.LoseScreenCode.eventsList0(runtimeScene);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24708292);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Restart");
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects1[i].setScale(1.25);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24709452);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Exit");
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].setScale(1.25);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24712004);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DubrayLose"), gdjs.LoseScreenCode.GDDubrayLoseObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseExit"), gdjs.LoseScreenCode.GDLoseExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoseRestart"), gdjs.LoseScreenCode.GDLoseRestartObjects1);
{for(var i = 0, len = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].getBehavior("Tween").removeTween("SceneFadeIn");
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects1[i].getBehavior("Tween").removeTween("SceneFadeIn");
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].getBehavior("Tween").removeTween("SceneFadeIn");
}
}
{for(var i = 0, len = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 400, false);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseRestartObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseRestartObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 400, false);
}
for(var i = 0, len = gdjs.LoseScreenCode.GDLoseExitObjects1.length ;i < len;++i) {
    gdjs.LoseScreenCode.GDLoseExitObjects1[i].getBehavior("Tween").addObjectOpacityTween("FadeOut", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 400, false);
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
{gdjs.evtTools.sound.setSoundOnChannelVolume(runtimeScene, 0, Math.max(0, gdjs.evtTools.sound.getSoundOnChannelVolume(runtimeScene, 0) - 250 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DubrayLose"), gdjs.LoseScreenCode.GDDubrayLoseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length;i<l;++i) {
    if ( gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].getBehavior("Tween").exists("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.LoseScreenCode.GDDubrayLoseObjects1[k] = gdjs.LoseScreenCode.GDDubrayLoseObjects1[i];
        ++k;
    }
}
gdjs.LoseScreenCode.GDDubrayLoseObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseScreenCode.GDDubrayLoseObjects1.length;i<l;++i) {
    if ( gdjs.LoseScreenCode.GDDubrayLoseObjects1[i].getBehavior("Tween").hasFinished("FadeOut") ) {
        isConditionTrue_0 = true;
        gdjs.LoseScreenCode.GDDubrayLoseObjects1[k] = gdjs.LoseScreenCode.GDDubrayLoseObjects1[i];
        ++k;
    }
}
gdjs.LoseScreenCode.GDDubrayLoseObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24714692);
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.LoseScreenCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


gdjs.LoseScreenCode.eventsList2(runtimeScene);
}


};

gdjs.LoseScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoseScreenCode.GDDubrayLoseObjects1.length = 0;
gdjs.LoseScreenCode.GDDubrayLoseObjects2.length = 0;
gdjs.LoseScreenCode.GDDubrayLoseObjects3.length = 0;
gdjs.LoseScreenCode.GDLoseRestartObjects1.length = 0;
gdjs.LoseScreenCode.GDLoseRestartObjects2.length = 0;
gdjs.LoseScreenCode.GDLoseRestartObjects3.length = 0;
gdjs.LoseScreenCode.GDLoseExitObjects1.length = 0;
gdjs.LoseScreenCode.GDLoseExitObjects2.length = 0;
gdjs.LoseScreenCode.GDLoseExitObjects3.length = 0;

gdjs.LoseScreenCode.eventsList3(runtimeScene);
gdjs.LoseScreenCode.GDDubrayLoseObjects1.length = 0;
gdjs.LoseScreenCode.GDDubrayLoseObjects2.length = 0;
gdjs.LoseScreenCode.GDDubrayLoseObjects3.length = 0;
gdjs.LoseScreenCode.GDLoseRestartObjects1.length = 0;
gdjs.LoseScreenCode.GDLoseRestartObjects2.length = 0;
gdjs.LoseScreenCode.GDLoseRestartObjects3.length = 0;
gdjs.LoseScreenCode.GDLoseExitObjects1.length = 0;
gdjs.LoseScreenCode.GDLoseExitObjects2.length = 0;
gdjs.LoseScreenCode.GDLoseExitObjects3.length = 0;


return;

}

gdjs['LoseScreenCode'] = gdjs.LoseScreenCode;
