'use client';

import {useState} from 'react';
import Image from 'next/image';

type Value = {title:string;items:string[]};
type Photo = {src:string;alt:string;width:number;height:number};

export default function ValuesSelector({values,image}:{values:Value[];image:Photo}){
  const [active,setActive]=useState(0);
  if(values.length===0)return null;

  return <div className="values-layout">
    <div className="values-left">
      <p className="eyebrow">Our values</p>
      <h2>Our Commitment in Action</h2>
      <p>Our values guide everything we do. We foster a culture of safety, respect, and belonging, where every employee is protected and celebrated.</p>
      <div className="value-options" role="group" aria-label="Our values">
        {values.map((value,index)=><button
          key={value.title}
          type="button"
          className="value-option"
          aria-pressed={active===index}
          aria-controls={`value-panel-${index}`}
          onClick={()=>setActive(index)}
        ><span className="value-marker" aria-hidden="true">{active===index?'●':'○'}</span>{value.title}</button>)}
      </div>
    </div>
    <div className="values-right">
      <div className="value-panels">
        {values.map((value,index)=><section
          key={value.title}
          id={`value-panel-${index}`}
          className={`value-panel${active===index?' is-active':''}`}
          aria-hidden={active!==index}
          tabIndex={active===index?0:-1}
        ><h3>{value.title}</h3><ul>{value.items.map((item,itemIndex)=><li key={itemIndex}>{item}</li>)}</ul></section>)}
      </div>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="values-image" />
    </div>
    <span className="sr-only" aria-live="polite">{values[active].title} selected</span>
  </div>;
}
