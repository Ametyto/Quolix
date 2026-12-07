'use strict';
var albino = false;

function spChange(src){
    let base = "";
    let target = document.querySelector('#basevar');
    target.removeChild(document.querySelector('#bb'));
    switch (parseInt(src.value)){
        case 1:
            baseChange('1_2_1');
            base = `<details open id="bb">
                    <summary>База</summary>
                    <div>
                        <input type="checkbox" name="mutation" id="vitiligo" onchange="vitChange('1_0')" value="1_0">
                        <span>Витилиго</span>
                    </div>
                    <div>
                        <input class="selector" onchange="baseChange('1_1');" type="radio" name="base" value="1_1">
                        <span>Альбинос</span>
                    </div>
                    <details>
                    <summary>Пустой</summary>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_2_1');" value="1_2_1" checked>
                            <span>Черный</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_2_2');" value="1_2_2">
                            <span>Серый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_2_3');" value="1_2_3">
                            <span>Зеленый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_2_4');" value="1_2_4">
                            <span>Салатовый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_2_5');" value="1_2_5">
                            <span>Коричневый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_2_6');" value="1_2_6">
                            <span>Коричнево-зеленый</span>
                        </div>
                    </details>
                    <details>
                    <summary>Дробленый волнистый</summary>
                        <div>
                            <input class="selector" data-drbase="1_3_1" type="radio" name="base">
                            <span>Черный</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_3_1');" value="1_3_1">
                            <label>Серый</label>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_3_2');" value="1_3_2">
                            <span>Зеленый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_3_3');" value="1_3_3">
                            <span>Салатовый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_3_4');" value="1_3_4">
                            <span>Коричневый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_3_5');" value="1_3_5">
                            <span>Коричнево-зеленый</span>
                        </div>
                    </details>
                    <details>
                    <summary>Полосатый</summary>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_4_1');" value="1_4_1">
                            <span>Черный</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_4_2');" value="1_4_2">
                            <span>Серый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_4_3');" value="1_4_3">
                            <span>Зеленый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_4_4');" value="1_4_4">
                            <span>Салатовый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_4_5');" value="1_4_5">
                            <span>Коричневый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_4_6');" value="1_4_6">
                            <span>Коричнево-зеленый</span>
                        </div>
                    </details>
                    <details>
                    <summary>Пятнистый</summary>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_5_1');" value="1_5_1">
                            <span>Черный</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_5_2');" value="1_5_2">
                            <span>Серый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_5_3');" value="1_5_3">
                            <span>Зеленый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_5_4');" value="1_5_4">
                            <span>Салатовый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_5_5');" value="1_5_5">
                            <span>Коричневый</span>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('1_5_6');" value="1_5_6">
                            <span>Коричнево-зеленый</span>
                        </div>
                    </details>
                    </details>`
            break;
        case 2:
            baseChange('2_2_1');
            base = `<details open id="bb">
            <summary>База</summary>
                <div>
                    <input type="checkbox" name="mutation" id="vitiligo" onchange="vitChange('2_0')" value="2_0">
                    <span>Витилиго</span>
                </div>
                <div>
                    <input type="radio" name="base" onchange="baseChange('2_1');" value="2_1">
                    <span>Альбинос</span>
                </div>
                <details>
                    <summary>Пустой</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_1');" value="2_2_1" checked>
                        <span>Черный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_2');" value="2_2_2">
                        <span>Серый</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_3');" value="2_2_3">
                        <span>Голубой</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_4');" value="2_2_4">
                        <span>Песочный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_5');" value="2_2_5">
                        <span>Песочно-голубой</span>
                    </div>
                </details>
                <details>
                    <summary>Волнистый</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_1');" value="2_3_1">
                        <span>Черный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_2');" value="2_3_2">
                        <span>Серый</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_3');" value="2_3_3">
                        <span>Голубой</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_4');" value="2_3_4">
                        <span>Песочный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_5');" value="2_3_5">
                        <span>Песочно-голубой</span>
                    </div>
                </details>
                <details>
                    <summary>Большие полосы</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_1');" value="2_4_1">
                        <span>Черный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_2');" value="2_4_2">
                        <span>Серый</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_3');" value="2_4_3">
                        <span>Голубой</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_4');" value="2_4_4">
                        <span>Песочный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_5');" value="2_4_5">
                        <span>Песочно-голубой</span>
                    </div>
                </details>
                <details>
                    <summary>Полосатый</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_1');" value="2_5_1">
                        <span>Черный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_2');" value="2_5_2">
                        <span>Серый</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_3');" value="2_5_3">
                        <span>Голубой</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_4');" value="2_5_4">
                        <span>Песочный</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_5');" value="2_5_5">
                        <span>Песочно-голубой</span>
                    </div>
                </details>
          </details>`
            break;
        case 3:
            baseChange('3_2_1');
            base = `<details open id="bb">
                    <summary>База</summary>
                    <div>
                        <input type="checkbox" name="mutation" id="vitiligo" onchange="vitChange('3_0')" value="3_0">
                        <span>Витилиго</span>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('3_1');" value="3_1">
                        <span>Альбинос</span>
                    </div>
                        <details>
                            <summary>Пустой</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_2_1');" value="3_2_1" checked>
                                <span>Черный</span>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_2_2');" value="3_2_2">
                                <span>Серый</span>
                            </div>
                        </details>
                        <details>
                            <summary>Волнистый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_3_1');" value="3_3_1">
                                <span>Черный</span>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_3_2');" value="3_3_2">
                                <span>Серый</span>
                            </div>
                        </details>
                        <details>
                            <summary>Большие полосы</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_4_1');" value="3_4_1">
                                <span>Черный</span>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_4_2');" value="3_4_2">
                                <span>Серый</span>
                            </div>
                        </details>
                        <details>
                            <summary>Полосатый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_5_1');" value="3_5_1">
                                <span>Черный</span>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_5_2');" value="3_5_2">
                                <span>Серый</span>
                            </div>
                        </details>
                        <details>
                            <summary>Дробленый волнистый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_6_1');" value="3_6_1">
                                <span>Черный</span>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_6_2');" value="3_6_2">
                                <span>Серый</span>
                            </div>
                        </details>
                        <details>
                            <summary>Пятнистый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_7_1');" value="3_7_1">
                                <span>Черный</span>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_7_2');" value="3_7_2">
                                <span>Серый</span>
                            </div>
                        </details>
                  </details>`
            break;
    }
    vitChange('0');
    target.insertAdjacentHTML('afterbegin', base);
    return false;
}

function eyeChange(bid){
    if (albino === true){
        alert("Альбинос не может поменять цвет глаз!");
        return false;
    }
    let target = document.querySelector('#pic');
    let img = document.querySelector("#dreye");
    target.removeChild(img);
    target.insertAdjacentHTML('beforeEnd', '<img src="../static/pictures/eye/'+bid+'.png" alt="Глаз" height="758px" width="623px" id="dreye" class="dre">');
    return false;
}

function baseChange(bid){
    if (albino === true){
        albino = false;
        eyeChange('1');
        let eye1 = document.getElementById('inyeye-1');
        eye1.checked = true;
    }
    let target = document.querySelector('#pic');
    let img = document.querySelector('#drbase');
    target.removeChild(img);
    target.insertAdjacentHTML('afterBegin', '<img src="../static/pictures/base/' + bid + '.png" alt="Окрас" height="758px" width="623px" id="drbase">');
    if (bid == '1_1' | bid == '2_1' | bid == '3_1'){
        eyeChange('alb');
        let eyes = document.getElementsByName('eye');
        let selected_eye;
        for (let i = 0; i < eyes.length; i++){
            if (eyes[i].type == "radio" && eyes[i].checked){
                selected_eye = eyes[i];
            }
        }
        document.getElementById('inyeye-alb').checked = true;
        albino = true;
    }
}

function vitChange(bid){
    let target = document.querySelector('#pic');
    let img = document.getElementById("drvitiligo");
    let bye = false;
    if (img){bye = true;}
    if ((bid=='0' & bye===true) | bye===true){
        target.removeChild(img);
    }else if (bid!='0'){
        target.insertAdjacentHTML('afterBegin', '<img src="../static/pictures/base/' + bid + '.png" alt="Витилиго" height="758px" width="623px" id="drvitiligo" class="drv">');
    }
}

```$(document).ready(function() {
    var currrent_config;
    var albino = false;
    $('.selector').on('change', function(){
  
        let drbase=$(this).data('drbase');
        baseChange(drbase)
       
    })

   function eyeChange(bid){
        currrent_config['eye']=bid;
        if (albino === true){
            alert("Альбинос не может поменять цвет глаз!");
            return false;
        }
        $('#dryey').remove();
        $('#pic').append('<img src="../static/pictures/eye/'+bid+'.png" alt="Глаз" height="758px" width="623px" id="dreye" class="dre">');
    }

    function baseChange(bid){
        currrent_config['base']=bid;
        if (albino === true){
            albino = false;
            currrent_config['albino']=false;
            eyeChange('1');
        }
        $('#drbase').remove();
        $('#pic').append('<img src="../static/pictures/base/' + bid + '.png" alt="Окрас" height="758px" width="623px" id="drbase">');
        if (bid == '1_1' | bid == '2_1' | bid == '3_1'){
            $('#dreye').remove();
            $('#pic').append('<img src="../static/pictures/eye/alb.png" alt="Глаз" height="758px" width="623px" id="dreye" class="dr">');
            currrent_config['albino']=false;
        }
    }
        


})```