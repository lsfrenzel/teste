gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.GDRedButtonWithStoneFrameObjects1= [];
gdjs.MenuCode.GDRedButtonWithStoneFrameObjects2= [];
gdjs.MenuCode.GDbotaoObjects1= [];
gdjs.MenuCode.GDbotaoObjects2= [];
gdjs.MenuCode.GDMonstroObjects1= [];
gdjs.MenuCode.GDMonstroObjects2= [];
gdjs.MenuCode.GDPirataObjects1= [];
gdjs.MenuCode.GDPirataObjects2= [];


gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDMonstroObjects1Objects = Hashtable.newFrom({"Monstro": gdjs.MenuCode.GDMonstroObjects1});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDMonstroObjects1Objects = Hashtable.newFrom({"Monstro": gdjs.MenuCode.GDMonstroObjects1});
gdjs.MenuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("botao"), gdjs.MenuCode.GDbotaoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDbotaoObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDbotaoObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDbotaoObjects1[k] = gdjs.MenuCode.GDbotaoObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDbotaoObjects1.length = k;
if (isConditionTrue_0) {
gdjs.MenuCode.GDMonstroObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : runtimeScene), gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDMonstroObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), "");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Monstro"), gdjs.MenuCode.GDMonstroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDMonstroObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDMonstroObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDMonstroObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDMonstroObjects1[i].deleteFromScene(runtimeScene);
}
}}

}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDRedButtonWithStoneFrameObjects1.length = 0;
gdjs.MenuCode.GDRedButtonWithStoneFrameObjects2.length = 0;
gdjs.MenuCode.GDbotaoObjects1.length = 0;
gdjs.MenuCode.GDbotaoObjects2.length = 0;
gdjs.MenuCode.GDMonstroObjects1.length = 0;
gdjs.MenuCode.GDMonstroObjects2.length = 0;
gdjs.MenuCode.GDPirataObjects1.length = 0;
gdjs.MenuCode.GDPirataObjects2.length = 0;

gdjs.MenuCode.eventsList0(runtimeScene);
gdjs.MenuCode.GDRedButtonWithStoneFrameObjects1.length = 0;
gdjs.MenuCode.GDRedButtonWithStoneFrameObjects2.length = 0;
gdjs.MenuCode.GDbotaoObjects1.length = 0;
gdjs.MenuCode.GDbotaoObjects2.length = 0;
gdjs.MenuCode.GDMonstroObjects1.length = 0;
gdjs.MenuCode.GDMonstroObjects2.length = 0;
gdjs.MenuCode.GDPirataObjects1.length = 0;
gdjs.MenuCode.GDPirataObjects2.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
