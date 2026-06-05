import React from 'react';
import './label.css';

const Label = (props) => {
    return (
        <div className="lbl">
            <p>{props.text}</p>
        </div>
    );
}

export default Label;
