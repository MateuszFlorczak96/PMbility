import type { ImgHTMLAttributes } from "react";
import dimensions from "@/data/image-dimensions.json";

export function SiteImage({src,loading,decoding="async",...props}:ImgHTMLAttributes<HTMLImageElement>){
 const size=typeof src==='string'?(dimensions as Record<string,{width:number;height:number}>)[src]:undefined;
 const prominent=/hero|portrait/.test(props.className||'');
 return <img src={src} width={size?.width} height={size?.height} loading={loading||(prominent?'eager':'lazy')} fetchPriority={prominent?'high':undefined} decoding={decoding} {...props}/>;
}
