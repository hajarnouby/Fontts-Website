import React from 'react';
import './btn.css';

const Btn = (props) => {
    return (
        <button className={`cbtn ${props.variant === 'outline' ? 'cbtnout' : 'cbtnpri'}`} onClick={props.onClick}>
            {props.title}
        </button>
    );
}

export default Btn;
