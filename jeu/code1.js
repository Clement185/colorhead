gdjs.IntroCode = {};
gdjs.IntroCode.localVariables = [];
gdjs.IntroCode.idToCallbackMap = new Map();
gdjs.IntroCode.GDFondIntroObjects1= [];
gdjs.IntroCode.GDFondIntroObjects2= [];
gdjs.IntroCode.GDCoiffeurObjects1= [];
gdjs.IntroCode.GDCoiffeurObjects2= [];
gdjs.IntroCode.GDManuelDObjects1= [];
gdjs.IntroCode.GDManuelDObjects2= [];
gdjs.IntroCode.GDComptoirObjects1= [];
gdjs.IntroCode.GDComptoirObjects2= [];
gdjs.IntroCode.GDBolTeintureObjects1= [];
gdjs.IntroCode.GDBolTeintureObjects2= [];
gdjs.IntroCode.GDMauveineIntroObjects1= [];
gdjs.IntroCode.GDMauveineIntroObjects2= [];
gdjs.IntroCode.GDBoiteDialogueObjects1= [];
gdjs.IntroCode.GDBoiteDialogueObjects2= [];
gdjs.IntroCode.GDEtiquetteNomObjects1= [];
gdjs.IntroCode.GDEtiquetteNomObjects2= [];
gdjs.IntroCode.GDTexteDialogueObjects1= [];
gdjs.IntroCode.GDTexteDialogueObjects2= [];
gdjs.IntroCode.GDTexteNomObjects1= [];
gdjs.IntroCode.GDTexteNomObjects2= [];
gdjs.IntroCode.GDTexteAideObjects1= [];
gdjs.IntroCode.GDTexteAideObjects2= [];


gdjs.IntroCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 100));
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets/musique_niveau_aurec3_redux.ogg", 100, true, 13.37, 1);
}
}

}


};gdjs.IntroCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 100, 13.37);
}

{ //Subevents
gdjs.IntroCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MauveineIntro"), gdjs.IntroCode.GDMauveineIntroObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDMauveineIntroObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDMauveineIntroObjects1[i].setOpacity(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).add(45 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() < gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getScene().getVariables().getFromIndex(4)));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TexteDialogue"), gdjs.IntroCode.GDTexteDialogueObjects1);
gdjs.copyArray(runtimeScene.getObjects("TexteNom"), gdjs.IntroCode.GDTexteNomObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDTexteDialogueObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDTexteDialogueObjects1[i].getBehavior("Text").setText(gdjs.evtTools.string.subStr(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(4).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)))), 0, Math.floor(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber())));
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTexteNomObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDTexteNomObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(3).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Space");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() < gdjs.evtTools.string.strLen(gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(4).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))))));
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(9999);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(3).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)))) == "Coiffeur");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Coiffeur"), gdjs.IntroCode.GDCoiffeurObjects1);
gdjs.copyArray(runtimeScene.getObjects("ManuelD"), gdjs.IntroCode.GDManuelDObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDCoiffeurObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDCoiffeurObjects1[i].setColor("255;255;255");
}
}
{for(var i = 0, len = gdjs.IntroCode.GDManuelDObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDManuelDObjects1[i].setColor("215;210;225");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(3).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)))) == "Manuel D.");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Coiffeur"), gdjs.IntroCode.GDCoiffeurObjects1);
gdjs.copyArray(runtimeScene.getObjects("ManuelD"), gdjs.IntroCode.GDManuelDObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDManuelDObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDManuelDObjects1[i].setColor("255;255;255");
}
}
{for(var i = 0, len = gdjs.IntroCode.GDCoiffeurObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDCoiffeurObjects1[i].setColor("215;210;225");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.variable.getVariableString(runtimeScene.getScene().getVariables().getFromIndex(3).getChild(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)))) == "Mauvéine");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Coiffeur"), gdjs.IntroCode.GDCoiffeurObjects1);
gdjs.copyArray(runtimeScene.getObjects("ManuelD"), gdjs.IntroCode.GDManuelDObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDManuelDObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDManuelDObjects1[i].setColor("215;210;225");
}
}
{for(var i = 0, len = gdjs.IntroCode.GDCoiffeurObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDCoiffeurObjects1[i].setColor("215;210;225");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MauveineIntro"), gdjs.IntroCode.GDMauveineIntroObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDMauveineIntroObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDMauveineIntroObjects1[i].setOpacity(Math.min(255, (gdjs.IntroCode.GDMauveineIntroObjects1[i].getOpacity()) + 400 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= gdjs.evtTools.variable.getVariableChildCount(runtimeScene.getScene().getVariables().getFromIndex(4)));
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Escape");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Stage", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("EtiquetteNom"), gdjs.IntroCode.GDEtiquetteNomObjects1);
gdjs.copyArray(runtimeScene.getObjects("TexteNom"), gdjs.IntroCode.GDTexteNomObjects1);
{for(var i = 0, len = gdjs.IntroCode.GDEtiquetteNomObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDEtiquetteNomObjects1[i].getBehavior("Resizable").setWidth(Math.max(340, (( gdjs.IntroCode.GDTexteNomObjects1.length === 0 ) ? 0 :gdjs.IntroCode.GDTexteNomObjects1[0].getWidth()) + 72));
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTexteNomObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDTexteNomObjects1[i].setX((( gdjs.IntroCode.GDEtiquetteNomObjects1.length === 0 ) ? 0 :gdjs.IntroCode.GDEtiquetteNomObjects1[0].getPointX("")) + ((( gdjs.IntroCode.GDEtiquetteNomObjects1.length === 0 ) ? 0 :gdjs.IntroCode.GDEtiquetteNomObjects1[0].getWidth()) - (gdjs.IntroCode.GDTexteNomObjects1[i].getWidth())) / 2);
}
}
}

}


};

gdjs.IntroCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntroCode.GDFondIntroObjects1.length = 0;
gdjs.IntroCode.GDFondIntroObjects2.length = 0;
gdjs.IntroCode.GDCoiffeurObjects1.length = 0;
gdjs.IntroCode.GDCoiffeurObjects2.length = 0;
gdjs.IntroCode.GDManuelDObjects1.length = 0;
gdjs.IntroCode.GDManuelDObjects2.length = 0;
gdjs.IntroCode.GDComptoirObjects1.length = 0;
gdjs.IntroCode.GDComptoirObjects2.length = 0;
gdjs.IntroCode.GDBolTeintureObjects1.length = 0;
gdjs.IntroCode.GDBolTeintureObjects2.length = 0;
gdjs.IntroCode.GDMauveineIntroObjects1.length = 0;
gdjs.IntroCode.GDMauveineIntroObjects2.length = 0;
gdjs.IntroCode.GDBoiteDialogueObjects1.length = 0;
gdjs.IntroCode.GDBoiteDialogueObjects2.length = 0;
gdjs.IntroCode.GDEtiquetteNomObjects1.length = 0;
gdjs.IntroCode.GDEtiquetteNomObjects2.length = 0;
gdjs.IntroCode.GDTexteDialogueObjects1.length = 0;
gdjs.IntroCode.GDTexteDialogueObjects2.length = 0;
gdjs.IntroCode.GDTexteNomObjects1.length = 0;
gdjs.IntroCode.GDTexteNomObjects2.length = 0;
gdjs.IntroCode.GDTexteAideObjects1.length = 0;
gdjs.IntroCode.GDTexteAideObjects2.length = 0;

gdjs.IntroCode.eventsList1(runtimeScene);
gdjs.IntroCode.GDFondIntroObjects1.length = 0;
gdjs.IntroCode.GDFondIntroObjects2.length = 0;
gdjs.IntroCode.GDCoiffeurObjects1.length = 0;
gdjs.IntroCode.GDCoiffeurObjects2.length = 0;
gdjs.IntroCode.GDManuelDObjects1.length = 0;
gdjs.IntroCode.GDManuelDObjects2.length = 0;
gdjs.IntroCode.GDComptoirObjects1.length = 0;
gdjs.IntroCode.GDComptoirObjects2.length = 0;
gdjs.IntroCode.GDBolTeintureObjects1.length = 0;
gdjs.IntroCode.GDBolTeintureObjects2.length = 0;
gdjs.IntroCode.GDMauveineIntroObjects1.length = 0;
gdjs.IntroCode.GDMauveineIntroObjects2.length = 0;
gdjs.IntroCode.GDBoiteDialogueObjects1.length = 0;
gdjs.IntroCode.GDBoiteDialogueObjects2.length = 0;
gdjs.IntroCode.GDEtiquetteNomObjects1.length = 0;
gdjs.IntroCode.GDEtiquetteNomObjects2.length = 0;
gdjs.IntroCode.GDTexteDialogueObjects1.length = 0;
gdjs.IntroCode.GDTexteDialogueObjects2.length = 0;
gdjs.IntroCode.GDTexteNomObjects1.length = 0;
gdjs.IntroCode.GDTexteNomObjects2.length = 0;
gdjs.IntroCode.GDTexteAideObjects1.length = 0;
gdjs.IntroCode.GDTexteAideObjects2.length = 0;


return;

}

gdjs['IntroCode'] = gdjs.IntroCode;
