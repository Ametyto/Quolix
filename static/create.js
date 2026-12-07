'use strict';
var albino = false;

function spChange(src){
    let base = "";
    let target = document.querySelector('#basevar');
    target.removeChild(document.querySelector('#bb'));
    switch (parseInt(src.value)){
        case 1:
            base = `<details open id="bb">
                        <summary>База</summary>
                                <div>
                                    <input type="checkbox" name="mutation" id="vitiligo">
                                    <label>Витилиго</label>
                                </div>
                                <div>
                                    <input type="radio" name="base" onchange="baseChange('1_1');">
                                    <label>Альбинос</label>
                                </div>
                                <details>
                                <summary>Пустой</summary>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_2_1');">
                                        <label>Черный</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_2_2');">
                                        <label>Серый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_2_3');">
                                        <label>Зеленый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_2_4');">
                                        <label>Салатовый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_2_5');">
                                        <label>Коричневый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_2_6');">
                                        <label>Коричнево-зеленый</label>
                                    </div>
                                </details>
                                <details>
                                <summary>Дробленый волнистый</summary>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_3_1');">
                                        <label>Черный</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_3_2');">
                                        <label>Серый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_3_3');">
                                        <label>Зеленый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_3_4');">
                                        <label>Салатовый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_3_5');">
                                        <label>Коричневый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_3_6');">
                                        <label>Коричнево-зеленый</label>
                                    </div>
                                </details>
                                <details>
                                <summary>Полосатый</summary>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_4_1');">
                                        <label>Черный</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_4_2');">
                                        <label>Серый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_4_3');">
                                        <label>Зеленый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_4_4');">
                                        <label>Салатовый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_4_5');">
                                        <label>Коричневый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_4_6');">
                                        <label>Коричнево-зеленый</label>
                                    </div>
                                </details>
                                <details>
                                <summary>Пятнистый</summary>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_5_1');">
                                        <label>Черный</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_5_2');">
                                        <label>Серый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_5_3');">
                                        <label>Зеленый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_5_4');">
                                        <label>Салатовый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_5_5');">
                                        <label>Коричневый</label>
                                    </div>
                                    <div>
                                        <input type="radio" name="base" onchange="baseChange('1_5_6');">
                                        <label>Коричнево-зеленый</label>
                                    </div>
                                </details>
                      </details>`
            break;
        case 2:
            base = `<details open id="bb">
            <summary>База</summary>
                <div>
                    <input type="checkbox" name="mutation" id="vitiligo">
                    <label>Витилиго</label>
                </div>
                <div>
                    <input type="radio" name="base" onchange="baseChange('2_1');">
                    <label>Альбинос</label>
                </div>
                <details>
                    <summary>Пустой</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_1');">
                        <label>Черный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_2');">
                        <label>Серый</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_3');">
                        <label">Голубой</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_4');">
                        <label">Песочный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_2_5');">
                        <label">Песочно-голубой</label>
                    </div>
                </details>
                <details>
                    <summary>Волнистый</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_1');">
                        <label>Черный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_2');">
                        <label>Серый</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_3');">
                        <label">Голубой</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_4');">
                        <label">Песочный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_3_5');">
                        <label">Песочно-голубой</label>
                    </div>
                </details>
                <details>
                    <summary>Большие полосы</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_1');">
                        <label>Черный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_2');">
                        <label>Серый</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_3');">
                        <label">Голубой</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_4');">
                        <label">Песочный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_4_5');">
                        <label">Песочно-голубой</label>
                    </div>
                </details>
                <details>
                    <summary>Полосатый</summary>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_1');">
                        <label">Черный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_2');">
                        <label">Серый</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_3');">
                        <label">Голубой</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_4');">
                        <label">Песочный</label>
                    </div>
                    <div>
                        <input type="radio" name="base" onchange="baseChange('2_5_5');">
                        <label">Песочно-голубой</label>
                    </div>
                </details>
          </details>`
            break;
        case 3:
            base = `<details open id="bb">
                    <summary>База</summary>
                        <div>
                            <input type="checkbox" name="mutation" id="vitiligo">
                            <label>Витилиго</label>
                        </div>
                        <div>
                            <input type="radio" name="base" onchange="baseChange('3_1');">
                            <label>Альбинос</label>
                        </div>
                        <details>
                            <summary>Пустой</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_2_1');">
                                <label>Черный</label>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_2_2');">
                                <label>Серый</label>
                            </div>
                        </details>
                        <details>
                            <summary>Волнистый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_3_1');">
                                <label>Черный</label>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_3_2');">
                                <label>Серый</label>
                            </div>
                        </details>
                        <details>
                            <summary>Большие полосы</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_4_1');">
                                <label>Черный</label>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_4_2');">
                                <label>Серый</label>
                            </div>
                        </details>
                        <details>
                            <summary>Полосатый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_5_1');">
                                <label">Черный</label>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_5_2');">
                                <label">Серый</label>
                            </div>
                        </details>
                        <details>
                            <summary>Дробленый волнистый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_6_1');">
                                <label>Черный</label>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_6_2');">
                                <label>Серый</label>
                            </div>
                        </details>
                        <details>
                            <summary>Пятнистый</summary>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_7_1');">
                                <label>Черный</label>
                            </div>
                            <div>
                                <input type="radio" name="base" onchange="baseChange('3_7_2');">
                                <label>Серый</label>
                            </div>
                        </details>
                  </details>`
            break;
    }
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
    target.insertAdjacentHTML('beforeEnd', '<img src="../static/pictures/eye/'+bid+'.png" alt="Глаз" height="758px" width="623px" id="dreye" class="dr">');
    return false;
}

function baseChange(bid){
    if (albino === true){
        albino = false;
        eyeChange('1');
    }
    let target = document.querySelector('#pic');
    let img = document.querySelector('#drbase');
    target.removeChild(img);
    target.insertAdjacentHTML('afterBegin', '<img src="../static/pictures/base/' + bid + '.png" alt="Окрас" height="758px" width="623px" id="drbase">');
    if (bid == '1_1' | bid == '2_1' | bid == '3_1'){
        document.querySelector('#pic').removeChild(document.querySelector('#dreye'));
        document.querySelector('#pic').insertAdjacentHTML('beforeEnd', '<img src="../static/pictures/eye/alb.png" alt="Глаз" height="758px" width="623px" id="dreye" class="dr">');
        albino = true;
    }
    return false;
}