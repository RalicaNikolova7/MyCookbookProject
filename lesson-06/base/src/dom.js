import { html, render } from 'https://unpkg.com/lit-html?module';
import { until } from 'https://unpkg.com/lit-html/directives/until?module';


export {
    html,
    render,
    until
};

export function e(type, attributes, ...content) {
    const result = document.createElement(type);

    for (let [attr, value] of Object.entries(attributes || {})) {
        if (attr.substring(0, 2) == 'on') {
            result.addEventListener(attr.substring(2).toLocaleLowerCase(), value);
        } else {
            result[attr] = value;
        }
    }

    content = content.reduce((a, c) => a.concat(Array.isArray(c) ? c : [c]), []);

    content.forEach(node => {
        if (typeof node == 'string' || typeof node == 'number') {
            result.appendChild(document.createTextNode(node));
        } else {
            result.appendChild(node);
        }
    });

    return result;
}
