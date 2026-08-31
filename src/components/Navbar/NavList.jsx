import React from 'react';

export default function NavList({ items, ulClassName }) {
    return (
        <ul className={ulClassName}>
            {items.map((item, index) => {
                if (item.customNode) {
                    return <React.Fragment key={index}>{item.customNode}</React.Fragment>;
                }

                const content = item.isButton ? (
                    <button type="button" className={item.linkClassName} onClick={item.onClick}>
                        {item.icon && <i className={`${item.icon} me-2`}></i>}
                        {item.icon ? <span>{item.label}</span> : item.label}
                    </button>
                ) : (
                    <a href={item.href} className={item.linkClassName} onClick={item.onClick}>
                        {item.icon && <i className={`${item.icon} me-2`}></i>}
                        {item.icon ? <span>{item.label}</span> : item.label}
                    </a>
                );

                return (
                    <li key={item.id || index} className={item.liClassName}>
                        {content}
                    </li>
                );
            })}
        </ul>
    );
}
