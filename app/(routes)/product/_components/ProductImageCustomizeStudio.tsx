"use client"
import { Product } from '@/app/_components/PopularProudcts'
import { Crop, GalleryVerticalEnd, ImageOff, ImageUpscale, Upload } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Canvas, FabricImage } from 'fabric'
import { imagekit } from '@/lib/ImageKitInstance'



type Props = {
    product: Product,
     setDesignUrl:any
}
const DEFAULT_IMAGE='https://ik.imagekit.io/wv533efmq/strapi-uploads/logotshirt-removebg-preview.png'
const AITransformOptions=[
    {
        name:"BG Remove",
        icon:ImageOff,
        imagekitTr:'e-bgremove'
    },
      {
        name:"Upscale",
        icon:ImageUpscale,
        imagekitTr:'e-upscale'
    },
    {
        name:"Smart Crop",
        icon:Crop,
        imagekitTr:'fo-auto'
    },

     {
        name:"Shadow",
        icon:GalleryVerticalEnd,
        imagekitTr:'e-shadow'
    },
]

export const ProductImageCustomizeStudio = ({ product, setDesignUrl }: Props) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const containerRef = useRef<HTMLDivElement | null>(null)
    const [canvasInstance, setCanvasInstance] = useState<Canvas | null>(null)
   const[uploadedImage,setUploadedImage]=useState<string>(DEFAULT_IMAGE)
    useEffect(() => {
        if (!canvasRef.current || !containerRef.current) return

        // Container width ka 35.5% (400px par exactly 142px aayega)
        const getCanvasSize = () => {
            const containerWidth = containerRef.current?.offsetWidth || 400
            return Math.round(containerWidth * 0.355)
        }

        const initialSize = getCanvasSize()

        const initCanvas = new Canvas(canvasRef.current, {
            width: initialSize,
            height: initialSize,
            backgroundColor: 'transparent'
        })
        initCanvas.renderAll()
        setCanvasInstance(initCanvas)

        // Screen resize hone par canvas ko bhi responsive rakhne ke liye
        const handleResize = () => {
            const newSize = getCanvasSize()
            initCanvas.setDimensions({ width: newSize, height: newSize })
            initCanvas.renderAll()
        }

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            initCanvas.dispose()
        }
    }, [])
    
useEffect(()=>{
if(canvasInstance){
    AddDefaultIMageToCanavs()
    setDesignUrl(uploadedImage)
}
},[canvasInstance,uploadedImage])



    const AddDefaultIMageToCanavs=async()=>{
        const canvasImageRef=await FabricImage.fromURL(uploadedImage);
         canvasInstance?.clear()
            canvasInstance?.renderAll()
        canvasImageRef.scaleX=0.1;
        canvasImageRef.scaleY=0.1;
        canvasInstance?.add(canvasImageRef)
        canvasInstance?.renderAll()
    }
 const onHandleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        const uploadImageRef = await imagekit.upload({
            //@ts-ignore
            file: file,
            fileName: file?.name,
            isPublished: true,
            useUniqueFileName: false
        });

        const uploadedImageUrl = uploadImageRef?.url;
        console.log(uploadedImageUrl);

        if (uploadedImageUrl) {
            setUploadedImage(uploadedImageUrl)
            canvasInstance?.clear()
            canvasInstance?.renderAll()
            const canvasImageRef = await FabricImage.fromURL(uploadedImageUrl, {
                crossOrigin: 'anonymous'
            });
            canvasImageRef.scaleX = 0.1;
            canvasImageRef.scaleY = 0.1;
            canvasInstance?.add(canvasImageRef);
            canvasInstance?.renderAll();
        }
    }

 }
 const OnApplyAITransformation=(transformation:any,add:boolean)=>{
    if(add)
    {
if(uploadedImage?.includes('&tr='))
{
 const newUrl=uploadedImage+transformation+','
 setUploadedImage(newUrl);

}else{
    const newUrl=uploadedImage+'&tr='+transformation+','
 setUploadedImage(newUrl);

}
    }
    else{
        const newUrl=uploadedImage.replace(transformation,'')
 setUploadedImage(newUrl); 
    }
 }

 const isTransformationApplied=(transformation:string)=>{
    return uploadedImage?.includes(transformation)?false:true
 }

    return (
        <div className='flex items-center flex-col w-full px-2'>
            {/* Fixed 400px ki jagah w-full max-w-[400px] aur aspect-square */}
            <div 
                ref={containerRef}
                className='relative flex items-center justify-center w-full max-w-[400px] aspect-square'
            >
                {/* top-[95px] ki jagah top-[24%] taaki har screen par chest par rahe */}
                <div className='absolute top-[24%] left-1/2 -translate-x-1/2 z-10 border rounded-2xl border-dashed'>
                    <canvas
                        id='canvas'
                        ref={canvasRef}
                    />
                </div>

                <Image
                    src={product?.productimage[0]?.url}
                    alt={product?.title}
                    width={400}
                    height={400}
                    className='object-contain w-full h-full'
                />
            </div>

            {/* Ek line mein 5 columns */}
            <div className='grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 my-5 w-full max-w-[560px]'>
                <label htmlFor="uploadImage" className='h-full'>
                <div className='flex flex-col p-3 sm:p-4 h-full items-center justify-center border rounded-lg hover:border-primary cursor-pointer hover:bg-blue-50 text-center'>
                    <Upload />
                    <h2 className='text-xs sm:text-sm mt-1'>Upload Image</h2>
                </div>
                </label>
                <input type='file' id='uploadImage' className='hidden' onChange={onHandleImageUpload}/>

{AITransformOptions.map((item,index)=>(
    <div key={index} className={`flex flex-col p-3 sm:p-4 h-full items-center justify-center border rounded-lg hover:border-primary cursor-pointer hover:bg-blue-50 text-center ${uploadedImage.includes(item.imagekitTr)?'border-primary':null}`} onClick={()=>OnApplyAITransformation(item?.imagekitTr,isTransformationApplied(item.imagekitTr))}>
                    <item.icon />
                    <h2 className='text-xs sm:text-sm mt-1'>{item.name}</h2>
                </div>
))}

                
               
            </div>
        </div>
    )
}