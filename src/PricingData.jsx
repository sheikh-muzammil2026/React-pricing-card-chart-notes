import { Check, CircleCheckIcon} from 'lucide-react';
import React from 'react';

const PricingData = ({data}) => {
    const {name, billing, price, currency, features, popular} = data;
    return (
        <>
        <div className='p-4 shadow-md bg-amber-950 text-white rounded-md'>
        <h1 className='text-4xl'>{name}</h1>
        <h4 className='text-2xl'>{currency}{price}{billing}</h4>
       
           <div className='bg-amber-700 rounded-md p-4 mt-4'>
             {
                features.map((feature, index) => <p key={index} >
                    <span className='flex mb-3'> <CircleCheckIcon className='mr-3'></CircleCheckIcon>
                    {feature}</span>
                    </p>)

            }
           </div>
           <button className="btn btn-primary w-full mt-3">Subscribe</button>
        
        </div>

     <div className="card w-96 bg-base-100 shadow-sm">
  <div className="card-body">
    {popular && <span className="badge badge-xs badge-warning">Most Popular</span> }
    <div className="flex justify-between">
      <h2 className="text-3xl font-bold">{name}</h2>
      <span className="text-xl">{currency}{price}{billing}</span>
    </div>
    <ul className="mt-6 flex flex-col gap-2 text-xs">
        
        {
                features.map((feature, index) => <li key={index} >
                    <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    {feature}
                    </li>)

            }
    </ul>
    <div className="mt-6">
      <button className="btn btn-primary btn-block">Subscribe</button>
    </div>
  </div>
            </div>
        </>
    );
};

export default PricingData;