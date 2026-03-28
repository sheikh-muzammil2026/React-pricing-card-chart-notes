import React, { use } from 'react';
import PricingData from './pricingData';

const pricingPromise = fetch('/pricing.json').then(res => res.json());


const PricingCard = () => {
    const pricingData = use(pricingPromise);
   

    return (
        <div className='grid gap-2 mx-auto md:grid-cols-3 mt-8'>
            {
                pricingData.map(data => <PricingData key={data.id} data={data}></PricingData>)
            }
           
        </div>
    );
};

export default PricingCard;