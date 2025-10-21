// src/main.ts

import * as React from 'react';
import ReactDOM from 'react-dom/client';
import * as redi from '@wendellhu/redi';
import * as rediReact from '@wendellhu/redi/react-bindings';
import * as rxjs from 'rxjs';
import * as reactSpring from '@react-spring/web';

// 将所有模块聚合到一个对象中并作为默认导出
// 这个导出的对象最终会挂载到全局变量上
export default {
    React,
    ReactDOM,
    redi,
    rediReact,
    rxjs,
    reactSpring,
};