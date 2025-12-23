import React from 'react'

export default function Price({price, locale = 'ar-EG', currency = 'EGP'}) {
    const formatPrice=()=>
        new Intl.NumberFormat(locale,{
            style: 'currency',
            currency
        }).format(price);
  return (
    <span>{formatPrice()}</span>
  );
}