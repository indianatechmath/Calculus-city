function question(mode,level,i,a){
 const p=(n)=>`x^${n}`, X=`${a}*x`, v=`(${p(2)}+${a})`,u=`(${X}+1)`, E=`exp(${X})`, s=`sin(${X})`,c=`cos(${X})`;
 const make=(expr,choices,rule,work,hints,domain="")=>({expr,choices,steps:[rule,work,`Simplify to obtain @${choices[0]}${mode==="A"?" + C":""}@.`],hints,domain});
 const powers=["Differentiate the exponent using the power rule.","Check the coefficient.","Check the exponent.","A constant term has zero derivative."];
 const scale=["Check the inner derivative or substitution factor.","Check the sign.","Distinguish the original function from its derivative or primitive.","Check both the function and its coefficient."];
 if(mode==="D"){
 if(level===0){
 if(i===0)return make(`${a}`,["0","1",`${a}`,X,"x"],"Use the constant rule.","The function has the same value at every x, so its rate of change is zero.",["A horizontal line has zero slope.","The height of a horizontal line differs from its slope.","Multiplying by x would integrate the constant.","Look at how the output changes as x increases."]);
 let b=i===1?0:a;return make(p(a)+(b?`+${b}*x`:''),[`${a}*${p(a-1)}`+(b?`+${b}`:''),p(a-1),`${a}*${p(a)}`,p(a+1),`${a+1}*${p(a-1)}`],"Apply the power rule term by term.",`Bring down ${a} and reduce the exponent by one.`+(b?` The linear term contributes ${b}.`:''),powers);
 }
 if(level===1)return [
 make(s,[`${a}*${c}`,c,`-${a}*${c}`,s,`${a}*${s}`],"Use the sine derivative and chain rule.",`Differentiate sine to cosine, then multiply by the inner slope ${a}.`,scale),
 make(E,[`${a}*${E}`,E,`-${a}*${E}`,X,`${E}/${a}`],"Use the exponential chain rule.",`Keep the exponential and multiply by the derivative of @${X}@, which is ${a}.`,scale),
 make(`${a}*ln(x)`,[`${a}/x`,"1/x",`-${a}/x`,`${a}*x`,`${a}/x^2`],"Use the logarithm rule.","Keep the constant multiplier and replace ln(x) with its derivative 1/x.",scale,"x > 0")][i];
 if(level===2)return [
 make(`x*${s}`,[`${s}+${X}*${c}`,`${s}+x*${c}`,`${s}-${X}*${c}`,`${X}*${c}`,`${s}+${X}*${s}`],"Apply the product rule (fg)′ = f′g + fg′.",`The factors have derivatives @1@ and @${a}*${c}@. Substitute both into the two product terms.`,scale),
 make(`x/${u}`,[`1/${u}^2`,`1/${u}`,`-1/${u}^2`,`${a}/${u}^2`,`1/${u}^3`],"Apply the quotient rule.",`The numerator becomes @${u}-${X}=1@. Square the original denominator.`,["Square the denominator.","Check the subtraction order.","Simplify the numerator before dividing.","Check the power on the denominator."],`x ≠ −1/${a}`),
 make(`${v}^3`,[`6*x*${v}^2`,`3*${v}^2`,`-6*x*${v}^2`,`${v}^2`,`6*x*${v}^3`],"Use the chain rule for a cube.",`The outer derivative is @3*${v}^2@. Multiply by the inner derivative @2*x@.`,scale)][i];
 return [
 make(`x^2*${E}`,[`${E}*(2*x+${a}*x^2)`,`${E}*(2*x+x^2)`,`${E}*(2*x-${a}*x^2)`,`2*x*${E}`,`${a}*x^2*${E}`],"Combine the product and chain rules.",`Differentiate each factor in turn to get @2*x*${E}+x^2*${a}*${E}@. Factor out the exponential.`,scale),
 make(`x^2+${a}*y^2=1`,[`-x/(${a}*y)`,`-x/y`,`x/(${a}*y)`,`-${a}*y/x`,`-x/${a}`],"Differentiate implicitly with respect to x.",`Obtain @2*x+${2*a}*y*y′=0@. Move @2*x@ to the right and divide by @${2*a}*y@.`,scale,"Find dy/dx where y ≠ 0."),
 make(`x^(${X})`,[`x^(${X})*${a}*(ln(x)+1)`,`x^(${X})*(ln(x)+1)`,`x^(${X})*${a}*(ln(x)-1)`,`x^(${X})*ln(x)`,`x^(${X})*${a}`],"Take logarithms of y and differentiate.",`From @ln(y)=${X}*ln(x)@ obtain @y′/y=${a}*ln(x)+${a}@. Multiply by y.`,scale,"x > 0")][i];
 }
 if(level===0){if(i===0)return make(String(a),[X,"x",`-${X}`,String(a),`${a}*x^2`],"Integrate a constant.","Multiply the constant by x. Differentiating this linear term returns the given constant.",scale);
 let b=i===1?"":`+${a}*x`;return make(`${a+1}*${p(a)}`+(b?`+${a}`:""),[p(a+1)+b,`${a+1}*${p(a+1)}`+b,`-${p(a+1)}`+b,p(a)+b,`${p(a+1)}/${a}`+b],"Apply the integration power rule term by term.",`Raise the exponent to ${a+1} and divide by ${a+1}.`+(b?` Integrate the constant to @${X}@.`:""),scale)}
 if(level===1)return [
 make(c,[`${s}/${a}`,s,`-${s}/${a}`,c,`${a}*${s}`],"Reverse the cosine chain rule.",`Sine differentiates to cosine. Divide by the inner slope ${a}.`,scale),
 make(E,[`${E}/${a}`,E,`-${E}/${a}`,X,`${a}*${E}`],"Integrate the exponential.",`Differentiating @${E}@ introduces a factor of ${a}. Divide by this factor.`,scale),
 make(`${a}/x`,[`${a}*ln(abs(x))`,`ln(abs(x))`,`-${a}*ln(abs(x))`,X,`${a}/x^2`],"Apply the reciprocal integral rule.","Factor out the coefficient. On each interval excluding zero, ln|x| differentiates to 1/x.",scale,"x ≠ 0")][i];
 if(level===2)return [
 make(`${2*a}*x*cos(${a}*x^2)`,[`sin(${a}*x^2)`,`${a}*sin(${a}*x^2)`,`-sin(${a}*x^2)`,`cos(${a}*x^2)`,`sin(${a}*x^2)/${a}`],"Use substitution.",`Set @u=${a}*x^2@ and @du=${2*a}*x dx@. Integrate cos(u) to sin(u), then substitute back. Differentiating restores the inner factor.`,scale),
 make(`2*x/${v}`,[`ln(${v})`,`2*ln(${v})`,`-ln(${v})`,`1/${v}`,v],"Substitute the denominator.",`Set @u=${v}@. Then @du=2*x dx@ and the integral becomes ∫ du/u. The denominator is positive.`,scale),
 make(`(x^3+${X})/x`,[`x^3/3+${X}`,`x^3+${X}`,`x^3/3-${X}`,`x^2+${X}`,`x^3/3+${a}*x^2`],"Simplify before integrating.",`Divide each numerator term by x to obtain @x^2+${a}@. Apply the power rule to each term.`,scale,"x ≠ 0")][i];
 return [
 make(`x*${E}`,[`${E}*(${X}-1)/${a*a}`,`${E}*(${X}-1)/${a}`,`${E}*(${X}+1)/${a*a}`,`x*${E}/${a}`,`${E}*(${X}+1)`],"Use integration by parts.",`Choose u = x and @dv=${E} dx@. Then @v=${E}/${a}@. Compute uv − ∫v du and factor.`,scale),
 make(`sin(${X})^2`,[`x/2-sin(${2*a}*x)/${4*a}`,`x/2-sin(${2*a}*x)/2`,`x/2+sin(${2*a}*x)/${4*a}`,`sin(${X})`,`x-sin(${2*a}*x)/${4*a}`],"Use the power-reduction identity.",`Rewrite the integrand as @(1-cos(${2*a}*x))/2@. Integrate both terms, dividing the sine term by the inner slope.`,scale),
 make(`1/(x*(ln(x)+${a}))`,[`ln(abs(ln(x)+${a}))`,`2*ln(abs(ln(x)+${a}))`,`-ln(abs(ln(x)+${a}))`,`1/(ln(x)+${a})`,`ln(x)+${a}`],"Recognize a nested substitution.",`Set @u=ln(x)+${a}@. Since du = dx/x, integrate du/u to ln|u| and substitute back.`,scale,`x > 0 and ln(x) ≠ −${a}`)][i];
}
