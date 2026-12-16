"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpLeft, ArrowUpRight, BedDouble, BrushCleaning, Building2, Check, ChevronDown, ClipboardList, Clock,
  Cog, FlaskConical, Hand, Heart, HeartPulse, Hotel, Menu, MessageSquareText, PanelTop, RotateCcw,
  School, Search, ShieldCheck, Shirt, Sparkles, ScrollText, Send, SlidersHorizontal,
  Wind, BriefcaseBusiness, PackageSearch, MapPin, Box, Trash2, CheckCircle2, AlertCircle, Mail, Phone, UserRound
} from "lucide-react";
import { categories, categoryBySlug, consultationMessage, productById, products, type Product } from "@/lib/site-data";
import { business } from "@/lib/business-config";
import { siteUrl } from "@/lib/site-url";
import { blogPostBySlug, publishedBlogPosts, type BlogPost } from "@/lib/blog";
import { ResourcesPage } from "@/components/resources-page";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const iconMap = { FlaskConical, BrushCleaning, Cog, ScrollText, PanelTop, Hand, Wind, BedDouble, Shirt, ShieldCheck, Trash2 };
const Icon = ({ name, size=22, strokeWidth=2 }:{name:string,size?:number,strokeWidth?:number}) => { const Component = iconMap[name as keyof typeof iconMap] || Box; return <Component size={size} strokeWidth={strokeWidth}/>; };
const mainLinks = [["/","Home"],["/about-us","About Us"],["/products","Products"],["/blog","Blog"],["/contact","Contact"]];
const productNavigationCategories = categories.filter(category=>category.slug!=="guest-room-amenities");
const navigationCategoryName = (slug:string,name:string) => slug==="linens-guest-apparel"?"Room Amenities & Guest Apparel":name;
const placeholderCategoryPages:Record<string,{title:string,prefix:string}> = {
  "cleaning-laundry-chemicals":{title:"Cleaning & Laundry Chemicals",prefix:"CLC"},
  "machinery-spare-parts":{title:"Machinery & Spare Parts",prefix:"MSP"},
  "air-care-fresheners":{title:"Air Care & Fresheners",prefix:"ACF"},
  "dispensing-systems":{title:"Dispensing Systems",prefix:"DS"},
  "pest-control-solutions":{title:"Pest Control Solutions",prefix:"PCS"},
  "cleaning-tools-equipment":{title:"Cleaning Tools, Safety & Utility",prefix:"CTE"},
  "papers-disposables":{title:"Paper Products & Disposables",prefix:"PD"},
  "hand-hygiene-soaps":{title:"Hand & Body Hygiene",prefix:"HHS"},
  "waste-bins-garbage-liners":{title:"Waste Bins & Garbage Liners",prefix:"WGB"},
  "linens-guest-apparel":{title:"Room Amenities & Guest Apparel",prefix:"RAGA"},
};
const clcPlaceholders = [
  ["CLC-1 ARIEL MATIC.jpg","ARIEL MATIC"],["CLC-2 DISHWASHING PASTE.jpg","DISHWASHING PASTE"],["CLC-3 MULTI-PURPOSE FLOOR CLEANER.jpg","MULTI-PURPOSE FLOOR CLEANER"],["CLC-4 DETTOL ANISEPTIC.png","DETTOL ANTISEPTIC"],["CLC-5 SURF EXCEL MATIC.jpg","SURF EXCEL MATIC"],["CLC-6 DISH WASH.jpg","DISH WASH"],["CLC-7 FLOOR CLEANER.jpg","FLOOR CLEANER"],["CLC-8 GLASS CLEANER.JPG","GLASS CLEANER"],["CLC-9 DISINFECTANT SURFACE CLEANER.jpg","DISINFECTANT SURFACE CLEANER"],["CLC-10 HARPIC.jpg","HARPIC"],["CLC-11 OXI BLEACH.jpg","OXI BLEACH"],["CLC-12 COMFORT FABRIC CONDITIONER.jpg","COMFORT FABRIC CONDITIONER"],["CLC-13 LIQUID DETERGENT.jpg","LIQUID DETERGENT"],["CLC-14 LIQUID DETERGENT.jpg","LIQUID DETERGENT"],["CLC-15 SURF EXCEL EASY WASH.jpg","SURF EXCEL EASY WASH"],["CLC-16 SURF EXCEL MATIC.jpg","SURF EXCEL MATIC"],["CLC-17 LAUNDRY DETERGENT.jpg","LAUNDRY DETERGENT"],["CLC-18 MULTI SURFACE CLEANER.jpg","MULTI SURFACE CLEANER"],["CLC-19 STERIMOP.jpg","STERIMOP"],["CLC-20 CAR SHAMPOO.jpg","CAR SHAMPOO"],["CLC-21 DISH WASH.jpg","DISH WASH"],["CLC-22 DRAIN CLEANER.jpg","DRAIN CLEANER"],["CLC-23 TILE CLEANER.jpg","TILE CLEANER"],["CLC-24 SURFACE DISINFECTANT.jpg","SURFACE DISINFECTANT"],["CLC-25 FLOOR DEEP CLEANER.jpg","FLOOR DEEP CLEANER"],["CLC-26 GLASS CLEANER.jpg","GLASS CLEANER"],["CLC-27 FLOOR CLEANER.jpg","FLOOR CLEANER"],["CLC-28 TOILET BOWL CLEANER.jpg","TOILET BOWL CLEANER"],["CLC-29 CARPET CLEANER.jpg","CARPET CLEANER"],["CLC-30 FURNITURE POLISH.jpg","FURNITURE POLISH"],["CLC-31 BATHROOM CLEANER CUM SANITIZER.jpg","BATHROOM CLEANER CUM SANITIZER"],["CLC-32 HARD SURFACE CLEANER.jpg","HARD SURFACE CLEANER"],["CLC-33 ECO DESCALER.jpg","ECO DESCALER"],["CLC-34 OVEN & GRILL CLEANER.jpg","OVEN & GRILL CLEANER"],["CLC-35 STEEL POLISH.jpg","STEEL POLISH"],["CLC-36 UPHOLSTERY CLEANER.jpg","UPHOLSTERY CLEANER"],["CLC-37 FABRIC SOFTNER.jpg","FABRIC SOFTNER"],["CLC-38 CHLORINE BLEACH.jpg","CHLORINE BLEACH"],["CLC-39 LIQUID DETERGENT.jpg","LIQUID DETERGENT"],["CLC-40 CAR SHAMPOO CONCENTRATE.jpg","CAR SHAMPOO CONCENTRATE"],["CLC-41 BLOOD STAIN REMOVER.jpg","BLOOD STAIN REMOVER"],["CLC-42  COKCPIT CARE.jpg","COKCPIT CARE"],["CLC-43 GUM & ADHESIVE REMOVER.jpg","GUM & ADHESIVE REMOVER"],["CLC-44 POLICE & WAX.jpg","POLICE & WAX"],["CLC-45 RUST STAIN REMOVER.jpg","RUST STAIN REMOVER"],["CLC-46 TAP CLEANER.jpg","TAP CLEANER"],["CLC-47 ULTRA FOAM CLEANER.jpg","ULTRA FOAM CLEANER"]
] as const;
const wgbPlaceholders = [
  ["WGB-1 BIN LINER.jpg","BIN LINER"],["WGB-2 GARBAGE BAG.jpg","GARBAGE BAG"],["WGB-3 COMPOSTABLE BIN LINER.jpg","COMPOSTABLE BIN LINER"],["WGB-4 SWING DUST BIN.jpg","SWING DUST BIN"],["WGB-5 PEDAL DUSTBIN.jpg","PEDAL DUSTBIN"],["WGB-6 OPEN DUSTBIN.jpg","OPEN DUSTBIN"],["WGB-7 SLIDING PUSH DUSTBIN.jpg","SLIDING PUSH DUSTBIN"],["WGB-8 PERFORATED WASTE BIN.jpg","PERFORATED WASTE BIN"],["WGB-9 SWING DUSTBIN.jpg","SWING DUSTBIN"],["WGB-10 STEEL PEDAL DUSTBIN.jpg","STEEL PEDAL DUSTBIN"],["WGB-11 COMPOST BIN.jpg","COMPOST BIN"],["WGB-12 PEDAL BIN.jpg","PEDAL BIN"],["WGB-13 TRASH BIN.jpg","TRASH BIN"],["WGB-14 WHEEL DUSTBIN WITH PEDAL.jpg","WHEEL DUSTBIN WITH PEDAL"],["WGB-15 WHEEL CART BIN.jpg","WHEEL CART BIN"]
] as const;
const mspPlaceholders = [
  ["MSP-1 VACUUM CLEANER.jpg","VACUUM CLEANER"],["MSP-2 DRY VACUUM CLEANER.jpg","DRY VACUUM CLEANER"],["MSP-3 HIGH PRESSURE WASHER.jpg","HIGH PRESSURE WASHER"],["MSP-4 CARTRIDGE FILTER.png","CARTRIDGE FILTER"],["MSP-5 FILTER DUST BAG.jpg","FILTER DUST BAG"],["MSP-6 HIGH PRESSURE HOSE PIPE.jpg","HIGH PRESSURE HOSE PIPE"],["MSP-7 VACUUM CLEANER.jpg","VACUUM CLEANER"],["MSP-8 ELECTRIC SWEEPER.jpg","ELECTRIC SWEEPER"],["MSP-9 COMPACT HOSE BOX.jpg","COMPACT HOSE BOX"],["MSP-10 DRY VACUUM CLEANER.jpg","DRY VACUUM CLEANER"],["MSP-11 HIGH PRESSURE WASHER.jpg","HIGH PRESSURE WASHER"],["MSP-12 HIGH PRESSURE WASHER.jpg","HIGH PRESSURE WASHER"],["MSP-13 THREADLESS OUTDOOR TAP ADAPTER.jpg","THREADLESS OUTDOOR TAP ADAPTER"],["MSP-14 HOSE COUPLING SET.jpg","HOSE COUPLING SET"],["MSP-15 WATER SUPPLY HOSE SET.jpg","WATER SUPPLY HOSE SET"],["MSP-16 PUSH SWEEPER.jpg","PUSH SWEEPER"],["MSP-17 CARPET & UPHOLSTERY CLEANER.jpeg","CARPET & UPHOLSTERY CLEANER"],["MSP-18 STEAM GENERATOR.jpg","STEAM GENERATOR"],["MSP-19 DRY VACUUM CLEANER.jpg","DRY VACUUM CLEANER"],["MSP-20 AIR BLOWER.jpg","AIR BLOWER"],["MSP-21 CORDLESS HANDHELD VACUUM CLEANER.jpg","CORDLESS HANDHELD VACUUM CLEANER"],["MSP-22 FLEECE FILTER BAG.jpg","FLEECE FILTER BAG"],["MSP-23 UNIVERSAL HOSE CONNECTOR.jpg","UNIVERSAL HOSE CONNECTOR"],["MSP-24 FLOOR NOZZLE.jpg","FLOOR NOZZLE"],["MSP-25 FLOOR CLEANER.jpg","FLOOR CLEANER"],["MSP-26 SINGLE DISC SCRUBBER.jpg","SINGLE DISC SCRUBBER"],["MSP-27 SCRUBBER DRIER.jpg","SCRUBBER DRIER"],["MSP-28 FOAM JET.jpg","FOAM JET"],["MSP-29 RIDE-ON SWEEPER.jpg","RIDE-ON SWEEPER"],["MSP-30 FLOOR SCRUBBER.jpg","FLOOR SCRUBBER"]
] as const;
const acfPlaceholders = [
  ["acf-01.jpg","AER POCKET"],["acf-02.jpg","ODONIL"],["acf-03.jpg","AER REFILL"],["acf-04.jpg","AER SPRAY"],["acf-05.jpg","AER MATIC"],["acf-06.jpg","DIFFUSER OIL"],["acf-07.jpg","REED DIFFUSER OIL"],["acf-08.jpg","SCENT DIFFUSER"],["acf-09.jpg","RECHARGEABLE SCENT DIFFUSER"],["acf-10.jpg","AIR PURIFIER"],["acf-11.jpg","AIR FRESHENER"],["acf-12.jpg","AIR FRESHENER"],["acf-13.jpg","AIR FRESHENER"],["acf-14.png","ROOM FRESHENER"],["acf-15.png","AIR FRESHENER"]
] as const;

const ctePlaceholders = [
  ["cte-01.jpg","CARPET BRUSH"],["cte-02.jpg","TOOL HOLDER - ORGANIZER"],["cte-03.jpg","COUNTER SQUEEZER"],["cte-04.jpg","CAUTION BOARD - SAFETY SIGN"],["cte-05.jpg","ANGLED CLEANING BRUSH"],["cte-06.jpg","DUSTPAN AND BROOM"],["cte-07.jpg","TOILET BRUSH SET"],["cte-08.jpg","COBWEB BRUSH"],["cte-09.jpg","MICROFIBER DUSTER"],["cte-10.jpg","FEATHER DUSTER"],["cte-11.jpg","WALL DUSTER (EXTENSIBLE)"],["cte-12.jpg","FLOOR WIPER"],["cte-13.jpg","DOUBLE BLADE WIPER"],["cte-14.jpg","WINDOW CLEANING KIT"],["cte-15.jpg","FLOOR SQUEEGEE"],["cte-16.jpg","SQUEEGEE SET"],["cte-17.jpg","DRY MOP"],["cte-18.jpg","WET MOP"],["cte-19.jpg","VELCRO MOP"],["cte-20.jpg","ROUND MOP - COTTON"],["cte-21.jpg","ROUND MOP - MICROFIBRE"],["cte-22.jpg","ROUND MOP"],["cte-23.jpg","TALL BRUSH"],["cte-24.jpg","TELESCOPIC POLE - EXTENDABLE"],["cte-25.jpg","ICE BOX"],["cte-26.jpg","LADDER"],["cte-27.jpg","CADDIE BASKET"],["cte-28.jpg","ELLISSE MOP BUCKET"],["cte-29.jpg","WRINGER"],["cte-30.jpg","BUCKET MOP WRINGER TROLLEY"],["cte-31.jpg","BUCKET MOP WRINGER TROLLEY"],["cte-32.jpg","BUCKET MOP WRINGER TROLLEY"],["cte-33.jpg","BUCKET MOP WRINGER TROLLEY"],["cte-34.jpg","BUCKET MOP WRINGER TROLLEY DELUXE"],["cte-35.jpg","DOUBLE BUCKET ON WHEELS"],["cte-36.jpg","BUCKET MOP WRINGER TROLLEY"],["cte-37.jpg","DOLLY - CLEVY BUCKET"],["cte-38.jpg","STARACE TROLLEY"],["cte-39.jpg","BRIX SCHOOL TROLLEY"],["cte-40.jpg","HOUSEKEEPING TROLLEY"],["cte-41.jpg","KITCHEN UTENSIL CART"]
] as const;

const dsPlaceholders = [
  ["ds-01.png","AUTOMATIC SOAP DISPENSER"],["ds-02.jpg","HANDWASH - SOAP DISPENSER"],["ds-03.jpg","AIR FRESHENER DISPENSER"],["ds-04.jpg","TWIN DISPENSER"],["ds-05.jpg","SOAP DISPENSER"],["ds-06.jpg","M-FOLD PAPER DISPENSER"],["ds-07.jpg","PAPER TOWEL DISPENSER"],["ds-08.jpg","TISSUE DISPENSER"],["ds-09.jpg","AUTOMATIC HAND DRYER"]
] as const;

const pdPlaceholders = [
  ["pd-01.jpg","SOFT NAPKINS"],["pd-02.jpg","M-FOLD PAPER"],["pd-03.jpg","DINNER NAPKINS"],["pd-04.jpg","HARD NAPKINS"],["pd-05.jpg","TOILET PAPER"],["pd-06.jpg","JRT - JUMBO ROLL TISSUE"],["pd-07.jpg","FACIAL TISSUE BOX"],["pd-08.jpg","BABY WIPES"],["pd-09.jpg","MAKE-UP CLEANSING WIPES"],["pd-10.jpg","TRAVEL WIPES"],["pd-11.jpg","ANTI-BACTERIAL WIPES"],["pd-12.jpg","WET WIPES"],["pd-13.jpg","SANITARY NAPKINS"],["pd-14.jpg","BABY DIAPER"],["pd-15.jpg","BOUFFANT CAP"],["pd-16.jpg","DISPOSABLE FACE MASK"],["pd-17.jpg","NITRILE GLOVES"],["pd-18.jpg","UTILITY GLOVES"]
] as const;

const hhsPlaceholders = [
  ["hhs-01.jpg","HAND WASH"],["hhs-02.jpg","GENTLE CARE - HANDWASH"],["hhs-03.jpg","ROSS AQUA HAND WASH"],["hhs-04.jpg","HAND WASH"],["hhs-05.jpg","BODY WASH"],["hhs-06.jpg","SHAMPOO"],["hhs-07.jpg","BODY WASH"],["hhs-08.jpg","LIQUID SOAP"],["hhs-09.jpg","SHOWER GEL"],["hhs-10.jpg","BODY LOTION"],["hhs-11.jpg","HAND RUB LIQUID - SANITIZER"]
] as const;
const pcsPlaceholders = [
  ["pcs-01.jpg","INSECT TREATMENT"],["pcs-02.jpg","INSECTICIDE"],["pcs-03.jpg","INSECTICIDE SPRAY BOTTLE"]
] as const;
const ragaPlaceholders = [
  ["raga-01.jpg","SHAMPOO"],["raga-02.jpg","BATH GEL"],["raga-03.jpg","CONDITIONER"],["raga-04.jpg","BODY LOTION"],["raga-05.jpg","ROUND SOAP"],["raga-06.jpg","SHOWER CAP"],["raga-07.jpg","VANITY KIT"],["raga-08.jpg","TOOTH BRUSH KIT"],["raga-09.jpg","SHAVING KIT"],["raga-10.jpg","DISPOSABLE SLIPPER"],["raga-11.jpg","DOUBLE LINING TOWEL"],["raga-12.jpg","BATH ROB"],["raga-13.jpg","APRON"],["raga-14.jpg","AUTOMATIC SHOE COVER"],["raga-15.jpg","AUTOMATIC SHOE SHINER"]
] as const;
const homepageCategoryHeadings:Record<string,[string,string]> = {
  "cleaning-laundry-chemicals":["Cleaning & Laundry Chemicals",""],
  "cleaning-tools-equipment":["Cleaning Tools, Safety & Utility",""],
  "machinery-spare-parts":["Machinery & Spare Parts",""],
  "papers-disposables":["Paper Products & Disposables",""],
  "dispensing-systems":["Dispensing Systems",""],
  "hand-hygiene-soaps":["Hand & Body Hygiene",""],
  "air-care-fresheners":["Air Care & Fresheners",""],
  "linens-guest-apparel":["Room Amenities & Guest Apparel",""],
  "pest-control-solutions":["Pest Control Solutions",""],
  "waste-bins-garbage-liners":["Waste Bins & Garbage Liners",""]
};
const categoryImages:Record<string,string> = {
  "cleaning-laundry-chemicals":"/assets/categories/cleaning-laundry-chemicals.png",
  "cleaning-tools-equipment":"/assets/categories/cleaning-tools-safety-utility.png",
  "machinery-spare-parts":"/assets/categories/machinery-spare-parts.png",
  "papers-disposables":"/assets/categories/paper-products-disposables.png",
  "dispensing-systems":"/assets/categories/dispensing-systems.png",
  "hand-hygiene-soaps":"/assets/categories/hand-body-hygiene.png",
  "air-care-fresheners":"/assets/categories/air-care-fresheners.png",
  "linens-guest-apparel":"/assets/categories/room-amenities-guest-apparel.png",
  "pest-control-solutions":"/assets/categories/pest-control-solutions.png",
  "waste-bins-garbage-liners":"/assets/categories/waste-bins-garbage-liners.png"
};
  const heroImages = [
    "/assets/hs01.jpg",
    "/assets/hs02.png",
    "/assets/hs03.png",
    "/assets/hs04.jpg",
    "/assets/hs05.jpg",
    "/assets/hs06.jpg",
    "/assets/hs07.png",
    "/assets/hs08.png",
    "/assets/hs09.jpg",
    "/assets/hs10.png",
    "/assets/hs11.jpg",
    "/assets/hs12.png",
    "/assets/hs13.jpg",
    "/assets/hs14.jpg",
    "/assets/hs15.jpg",
  ];
const heroHeadlines = [
  "The right Supplies for a Cleaner, Safer Facility",
  "Supplies that fit the way your Facility works",
  "Everything your Facility needs to stay ready",
  "Branded or Generic—matched to your needs",
  "A practical Supply Partner for you"
];
const heroFocalPoints = ["58% 50%","50% 52%","52% 52%","50% 50%","50% 58%","62% 52%","57% 55%","58% 50%","58% 50%","54% 52%","62% 54%","50% 58%","58% 50%","58% 54%","62% 48%"];
const homepageCategoryDescriptions:Record<string,string> = {
  "cleaning-laundry-chemicals":"Explore illustrative cleaning and laundry chemical types for routine facility, housekeeping and linen-care requirements.",
  "machinery-spare-parts":"Review illustrative machinery types and request information about compatible accessories or spare parts for your requirements.",
  "dispensing-systems":"Browse illustrative dispensing formats and discuss options suited to your washrooms, kitchens and shared spaces.",
  "air-care-fresheners":"Explore illustrative air-care and odor-control product types for a range of facility environments.",
  "pest-control-solutions":"Review illustrative pest-management supply categories. Request product-specific information and instructions before use.",
  "cleaning-tools-equipment":"Browse illustrative tools and equipment that support cleaning teams across different spaces and routines.",
  "papers-disposables":"Explore illustrative paper and disposable product types for washrooms, housekeeping and general facility use.",
  "hand-hygiene-soaps":"Review illustrative handwash and soap categories for institutional and commercial washroom requirements.",
  "linens-guest-apparel":"Explore illustrative linen and guest apparel types and discuss material, size and presentation requirements.",
  "waste-bins-garbage-liners":"Explore illustrative waste-collection products for washrooms, housekeeping, offices and facility operations."
};
const homepageCategoryExamples:Record<string,string> = {
  "cleaning-laundry-chemicals":"Floor Cleaners, Glass Cleaners, Disinfectants, Degreasers, Toilet Cleaners, Laundry Detergents, Fabric Conditioners, Stain Removers etc.",
  "machinery-spare-parts":"Vacuum Cleaners, Scrubber Dryers, Polishers, Pressure Washers, Lawn Mower, Pads, Hoses, Motors, Brushes, Replacement Parts etc.",
  "dispensing-systems":"Soap Dispensers, Sanitizer Dispensers, Tissue Dispensers, Paper-Towel Dispensers, Chemical-Dosing Systems.",
  "air-care-fresheners":"Aerosol Fresheners, Refills, Automatic Dispensers, Odor-Control Products, Fragrance Systems.",
  "pest-control-solutions":"Insect-Control Products, Traps, Repellents, Bait Stations, Application Equipment, Related Supplies.",
  "cleaning-tools-equipment":"Mops, Buckets, Wringers, Brushes, Squeegees, Dusters, Cleaning Carts, Warning Signs, Microfiber Products.",
  "papers-disposables":"Tissue Rolls, Paper Towels, Napkins, Garbage Bags, Disposable Gloves, Masks, Cups, Related Consumables.",
  "hand-hygiene-soaps":"Liquid Hand Wash, Foam Soap, Hand Sanitizer, Antibacterial Solutions, Industrial Hand Cleaners.",
  "linens-guest-apparel":"Toiletries, Dental Kits, Shaving Kits, Slippers, Room-Care Items, Hospitality Consumables, Housekeeping Apparel.",
  "waste-bins-garbage-liners":"Waste Bins, Garbage Liners, Recycling Bins, Pedal Bins, Bin Liners, Waste Bags."
};
const popularBrandLogos = [
  ["Godrej", "3840px-Godrej_Logo.svg.png"], ["Whisper", "346245.png"], ["Ariel", "ariel-logo.png"], ["Ecogenics", "ecogenics.png"],
  ["Pee Safe", "Artboard_1PeeSafeBlack11-01_417x.png"], ["Dettol", "Dettol-Logo-2010-2019.png"], ["Diversey", "diversey-holdings-logo-png_seekl.png"],
  ["Harpic", "Harpic_Logo-refresh_blueglow_rgb.png"], ["Aristo", "Aristo.png"], ["Karcher", "Karcher Logo.png"], ["Haylide", "Haylide.png"], ["PASEO", "latest.png"], ["Hilltake", "Hilltake.png"], ["Bagmati", "BAGMATI LOGO.png"], ["Lizol", "Lizol_Logo_Bacteria__Viruses.png"],
  ["Kleen Force", "logo.png"], ["Mr Muscle", "Mr-Muscles-logo-1.png"], ["Softy", "softylogo2.png"], ["Kuat", "Kuat.png"],
  ["Tide", "Tide-Logo.png"], ["Unilever", "Unilever-Logo.png"], ["IPC", "IPC logo.png"], ["Surf Excel", "unilever-surf-excel.png"], ["Comfort", "comfort.png"], ["Signora Ware", "Signora Ware logo.png"]
] as const;
const popularBrandShapes:Record<string,"horizontal"|"square"|"vertical"> = {
  "3840px-Godrej_Logo.svg.png":"horizontal", "BAGMATI LOGO.png":"horizontal", "346245.png":"horizontal", "ariel-logo.png":"square",
  "Artboard_1PeeSafeBlack11-01_417x.png":"square", "Dettol-Logo-2010-2019.png":"square", "diversey-holdings-logo-png_seekl.png":"horizontal",
  "Harpic_Logo-refresh_blueglow_rgb.png":"vertical", "Haylide.png":"horizontal", "latest.png":"horizontal", "Lizol_Logo_Bacteria__Viruses.png":"vertical", "Karcher Logo.png":"horizontal", "IPC logo.png":"vertical",
  "logo.png":"horizontal", "Mr-Muscles-logo-1.png":"horizontal", "softylogo2.png":"square", "Kuat.png":"horizontal", "Tide-Logo.png":"square", "Unilever-Logo.png":"vertical", "ecogenics.png":"horizontal", "unilever-surf-excel.png":"square", "comfort.png":"horizontal", "Signora Ware logo.png":"horizontal", "Hilltake.png":"horizontal", "Aristo.png":"horizontal"
};
const popularBrandScales:Record<string,number> = {
  "ariel-logo.png":.72, "346245.png":.7225, "Artboard_1PeeSafeBlack11-01_417x.png":.5625, "Dettol-Logo-2010-2019.png":.765,
  "diversey-holdings-logo-png_seekl.png":.765, "Haylide.png":.8, "latest.png":.612, "Lizol_Logo_Bacteria__Viruses.png":.85, "logo.png":.6375, "Mr-Muscles-logo-1.png":.729,
  "Tide-Logo.png":.68, "softylogo2.png":.81, "Kuat.png":.595, "Unilever-Logo.png":.65025, "3840px-Godrej_Logo.svg.png":.729, "BAGMATI LOGO.png":.6375, "ecogenics.png":.92, "unilever-surf-excel.png":.85, "comfort.png":.7225, "Signora Ware logo.png":.9, "Hilltake.png":.72, "Aristo.png":.6375, "Karcher Logo.png":.75, "IPC logo.png":.75
};
const formSubmitEndpoint = "https://formsubmit.co/ajax/aashutoshtrade@gmail.com";
const isCurrent = (pathname:string, href:string) => href === "/" ? pathname === "/" : href === "/about-us" ? pathname === "/about-us" || pathname === "/about" : pathname === href || (href === "/products" && pathname.startsWith("/products/"));
const resetPageScroll = () => window.scrollTo({top:0,left:0,behavior:"auto"});

async function sendFormSubmission(payload:Record<string,unknown>) {
  const response=await fetch(formSubmitEndpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({...payload,_captcha:"false"}),keepalive:true,signal:AbortSignal.timeout(15000)});
  const data=await response.json().catch(()=>({})) as {success?:boolean;message?:string};
  if(!response.ok||data.success===false)throw new Error(data.message||"Your request could not be sent. Please try again.");
}

declare global { interface Document { modelContext?: { registerTool:(tool:unknown, options?:{signal?:AbortSignal})=>void|Promise<void> } } }

export function SiteClient({ pathname }:{pathname:string}) {
  const [consultOpen,setConsultOpen] = useState(false);
  const openConsult = () => setConsultOpen(true);
  const websiteStructuredData = pathname === "/" ? {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ashutosh Trade",
    alternateName: "Ashutosh Trade Nepal",
    url: `${siteUrl}/`,
  } : null;

  useEffect(() => {
    if (window.location.hash) return;
    resetPageScroll();
    const frame=window.requestAnimationFrame(resetPageScroll);
    return () => window.cancelAnimationFrame(frame);
  },[pathname]);

  useEffect(() => {
    const context = document.modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    void Promise.resolve(context.registerTool({
      name:"start_digital_marketing_consultation_request",
      title:"Start a consultation request",
      description:"Open the request form for a free customized digital marketing plan. This does not confirm a booking.",
      inputSchema:{type:"object",properties:{},additionalProperties:false},
      annotations:{readOnlyHint:false,untrustedContentHint:false},
      execute:(input:unknown) => { if (!input || typeof input !== "object" || Object.keys(input as Record<string,unknown>).length) throw new Error("This tool does not accept input fields."); setConsultOpen(true); return {status:"form_opened",confirmation_required:true}; }
    },{signal:lifecycle.signal})).catch(()=>{});
    return () => lifecycle.abort();
  },[]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".section:not(.static-category-range)"));
    sections.forEach(section => section.classList.add("reveal-ready"));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }), { rootMargin:"0px 0px -8% 0px", threshold:0.06 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  },[pathname]);

  useEffect(() => {
    let frame = 0;
    let currentPosition = 0;
    let targetPosition = 0;
    const readTarget = () => {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      targetPosition = progress * 25;
    };
    const animateBackground = () => {
      currentPosition += (targetPosition - currentPosition) * 0.12;
      if (Math.abs(targetPosition - currentPosition) < 0.01) currentPosition = targetPosition;
      document.documentElement.style.setProperty("--background-position-y", `${currentPosition}%`);
      frame = currentPosition === targetPosition ? 0 : window.requestAnimationFrame(animateBackground);
    };
    const requestUpdate = () => {
      readTarget();
      if (!frame) frame = window.requestAnimationFrame(animateBackground);
    };
    readTarget();
    currentPosition = targetPosition;
    document.documentElement.style.setProperty("--background-position-y", `${currentPosition}%`);
    window.addEventListener("scroll", requestUpdate, { passive:true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.style.removeProperty("--background-position-y");
    };
  },[pathname]);

  return <>
    {websiteStructuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteStructuredData)}}/>}
    <div className="page-background" aria-hidden="true"/>
    <Header pathname={pathname} openConsult={openConsult}/>
    <main id="main-content">
      {pathname === "/" && <Home openConsult={openConsult}/>} 
      {(pathname === "/about-us" || pathname === "/about") && <About openConsult={openConsult}/>}
      {pathname === "/products" && <ProductsOverview openConsult={openConsult}/>}
      {pathname === "/blog" && <Blog/>}
      {pathname === "/resources" && <ResourcesPage/>}
      {pathname.startsWith("/blog/") && <BlogArticle post={blogPostBySlug[pathname.slice(6)]}/>}
      {pathname === "/contact" && <Contact openConsult={openConsult}/>} 
      {pathname === "/privacy-policy" && <LegalPage kind="privacy"/>}
      {pathname === "/terms" && <LegalPage kind="terms"/>}
      {pathname.startsWith("/products/") && <CategoryPage slug={pathname.replace("/products/","")} openConsult={openConsult}/>}
    </main>
    <Footer/>
    <a className="floating-whatsapp" href="https://wa.me/9779715556165" target="_blank" rel="noopener noreferrer" aria-label="Chat with Ashutosh Trade on WhatsApp" title="Chat on WhatsApp"><Image src="/assets/whatsappw.png" width={38} height={38} alt=""/></a>
    <ConsultationDialog open={consultOpen} setOpen={setConsultOpen}/>
  </>;
}

function Header({pathname,openConsult}:{pathname:string,openConsult:()=>void}) {
  const [productsOpen,setProductsOpen]=useState(false);
  const productsMenu=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const close=(event:MouseEvent)=>{if(productsMenu.current&&!productsMenu.current.contains(event.target as Node))setProductsOpen(false)};
    const escape=(event:KeyboardEvent)=>{if(event.key==="Escape")setProductsOpen(false)};
    document.addEventListener("mousedown",close); document.addEventListener("keydown",escape);
    return()=>{document.removeEventListener("mousedown",close);document.removeEventListener("keydown",escape)};
  },[]);
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className={pathname === "/blog" || pathname === "/resources" ? "site-header blog-listing-header" : "site-header"}>
      <Link className="brand logo-brand" href="/" aria-label="Ashutosh Trade home"><Image src="/assets/ashutosh-trade-logo.png" width={652} height={179} priority alt="Ashutosh Trade"/></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/" aria-current={pathname==="/"?"page":undefined} onClick={resetPageScroll}>HOME</Link>
        <Link href="/about-us" aria-current={isCurrent(pathname,"/about-us")?"page":undefined} onClick={resetPageScroll}>ABOUT US</Link>
        <div className="nav-products" ref={productsMenu} onMouseLeave={()=>setProductsOpen(false)}>
          <div className="nav-combo"><Link href="/products" aria-current={isCurrent(pathname,"/products")?"page":undefined} onClick={resetPageScroll}>PRODUCTS</Link><button type="button" aria-label="Show product categories" aria-expanded={productsOpen} aria-controls="product-mega-menu" onMouseEnter={()=>setProductsOpen(true)} onFocus={()=>setProductsOpen(true)} onClick={()=>setProductsOpen(true)}><ChevronDown size={17}/></button></div>
          {productsOpen&&<div className="mega-menu" id="product-mega-menu"><div className="mega-links">{productNavigationCategories.map(c=><Link key={c.slug} href={`/products/${c.slug}`} aria-current={pathname===`/products/${c.slug}`?"page":undefined} onClick={()=>setProductsOpen(false)}><span className="category-mini"><Icon name={c.icon} size={19} strokeWidth={1.35}/></span><span className="mega-link-label"><span>{navigationCategoryName(c.slug,c.shortName)}</span></span></Link>)}</div></div>}
        </div>
        <Link href="/blog" aria-current={pathname.startsWith("/blog") ? "page" : pathname === "/resources" ? "location" : undefined} onClick={resetPageScroll}>BLOG</Link>
        <Link href="/contact" aria-current={pathname==="/contact"?"page":undefined} onClick={resetPageScroll}>CONTACT</Link>
      </nav>
      <Sheet>
        <SheetTrigger asChild><button className="menu-button" aria-label="Open navigation"><Menu/></button></SheetTrigger>
        <SheetContent className="mobile-sheet"><SheetHeader className="sr-only"><SheetTitle>Navigation</SheetTitle></SheetHeader>
          <nav className="mobile-nav" aria-label="Mobile navigation"><SheetClose asChild><Link href="/" aria-current={pathname==="/"?"page":undefined} onClick={resetPageScroll}>HOME</Link></SheetClose><SheetClose asChild><Link href="/about-us" aria-current={isCurrent(pathname,"/about-us")?"page":undefined} onClick={resetPageScroll}>ABOUT US</Link></SheetClose><details open={pathname.startsWith("/products")}><summary>PRODUCTS <ChevronDown size={17}/></summary><div>{productNavigationCategories.map(c=><SheetClose asChild key={c.slug}><Link href={`/products/${c.slug}`} aria-current={pathname===`/products/${c.slug}`?"page":undefined}>{navigationCategoryName(c.slug,c.shortName)}</Link></SheetClose>)}</div></details><SheetClose asChild><Link href="/blog" aria-current={pathname.startsWith("/blog")?"page":undefined} onClick={resetPageScroll}>BLOG</Link></SheetClose><SheetClose asChild><Link href="/contact" aria-current={pathname==="/contact"?"page":undefined} onClick={resetPageScroll}>CONTACT</Link></SheetClose>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  </>;
}

function Blog() {
  return <div className="blog-page">
    <section className="page-hero blog-page-hero">
      <Image className="blog-page-hero-image" src="/assets/blog-page-base.png" alt="" fill priority sizes="100vw"/>
      <div className="blog-page-hero-shade"/>
      <div className="shell page-hero-inner">
        <h1 className="sr-only">Insights from Ashutosh Trade</h1>
        <p>
          <span><strong>Updates</strong> and <strong>practical ideas</strong> on</span>{" "}
          <span>housekeeping supplies, facility</span>{" "}
          <span>care and hygiene in Nepal</span>
        </p>
      </div>
    </section>
    <section className="section shell blog-listing" aria-label="Articles">
      {publishedBlogPosts.length ? <><div className="blog-grid">{publishedBlogPosts.map(post => <article className="blog-card" key={post.slug}>
        <Link className="blog-card-image" href={`/blog/${post.slug}`} aria-label={`Read ${post.listingTitle ?? post.title}`}>
          <Image src={post.featuredImage} alt={post.featuredImageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1034px) 47vw, 466px"/>
        </Link>
        <div className="blog-card-content">
          <div className="blog-card-meta">
            <span className="blog-card-avatar" aria-hidden="true"><UserRound size={19}/></span>
            <div>
              <span className="blog-card-author">{post.author}</span>
              <div className="blog-card-date">
                <time dateTime={post.publishedAt}>{formatBlogCardDate(post.publishedAt)}</time>
                <span aria-hidden="true">·</span>
                <span>{estimateBlogReadTime(post)} min read</span>
              </div>
            </div>
          </div>
          <h2><Link href={`/blog/${post.slug}`}>{post.listingTitle ?? post.title}</Link></h2>
          <p>{post.description}</p>
          <div className="blog-card-actions">
            <Link className="text-link" href={`/blog/${post.slug}`}>Read Article <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </div>
        </div>
      </article>)}</div><a className="blog-resources" href="/resources">&lt; RESOURCES &gt;</a></> : <div className="blog-empty"><h2>Articles are coming soon</h2><p>We have not published any articles yet. Check back for updates and practical guidance from Ashutosh Trade.</p><Link className="text-link" href="/products">Explore products <ArrowUpRight size={16}/></Link></div>}
    </section>
  </div>;
}

const formatBlogCardDate = (date: string) => new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T00:00:00Z`));

function estimateBlogReadTime(post: BlogPost) {
  const text = post.body.map(block => {
    if (block.type === "list") return block.items.join(" ");
    if (block.type === "table") return [block.headers.join(" "), ...block.rows.map(row => row.join(" "))].join(" ");
    if (block.type === "link") return block.label;
    return block.text;
  }).join(" ").trim();
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 225));
}

function BlogArticle({post}:{post:BlogPost}) {
  return <div className="journal-page">
    <div className="journal-column">
      <Link className="journal-back" href="/blog"><ArrowUpLeft size={16} aria-hidden="true"/> Back to BLOG</Link>
      <article className="journal-paper">
        <header>
          <div className="journal-byline">
            <span className="blog-card-avatar" aria-hidden="true"><UserRound size={19}/></span>
            <span>{post.author}</span><span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{formatBlogCardDate(post.publishedAt)}</time>
            <span aria-hidden="true">·</span><span>{estimateBlogReadTime(post)} min read</span>
          </div>
          <h1>{post.listingTitle ?? post.title}</h1>
          <p className="journal-summary">{post.description}</p>
        </header>
        <div className="journal-photo">
          <Image src={post.featuredImage} alt={post.featuredImageAlt} fill priority sizes="(max-width: 850px) 95vw, 784px"/>
        </div>
        <div className="journal-body">
          {post.body.map((block, index) => {
            switch (block.type) {
              case "heading": {
                const Heading = block.level === 3 ? "h3" : "h2";
                return <Heading key={index}>{block.text}</Heading>;
              }
              case "list":
                return <ul key={index} role="list">{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
              case "table":
                return <div key={index} className="journal-table-wrap"><table className="journal-table"><thead><tr>{block.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
              case "link":
                return <p key={index} className="journal-resource"><Link href={block.href} target="_blank" rel="noopener noreferrer">{block.label} <ArrowUpRight size={16} aria-hidden="true"/></Link></p>;
              default:
                return <p key={index}>{block.text}</p>;
            }
          })}
        </div>
        <Link className="journal-more" href="/blog"><ArrowUpLeft size={16} aria-hidden="true"/> more Articles</Link>
      </article>
    </div>
  </div>;
}

function Home({openConsult}:{openConsult:()=>void}) {
  const sectors = [
    [HeartPulse,"Hospitals &","Healthcare","Hygiene, cleaning and disposable supplies for demanding care environments."],
    [Hotel,"Hotels &","Hospitality","Room amenities, linens, cleaning systems and guest-facing essentials."],
    [School,"Schools &","Colleges","Practical products for classrooms, washrooms and shared facilities."],
    [Building2,"Commercial","Facilities","Equipment and consumables for buildings, complexes and managed sites."],
    [BriefcaseBusiness,"Corporate","Offices","Reliable everyday supplies that keep workplaces clean and presentable."],
  ] as const;
  return <>
    <section className="hero hero-slideshow"><HeroSlideshow openConsult={openConsult}/></section>
    <section className="section section-tint"><div className="shell"><SectionHead eyebrow="" title={<><span className="title-line">Supplies that fit</span><span className="title-line">the way your facility works</span></>} copy="Different spaces have different standards, routines and purchasing pressures. We start with the facility, usage and budget—not a one-size-fits-all list."/><div className="industry-grid">{sectors.map(([I,titleLineOne,titleLineTwo,copy])=><article className="industry-card" key={`${titleLineOne} ${titleLineTwo}`}><I/><h3><span>{titleLineOne}</span><span>{titleLineTwo}</span></h3><p>{copy}</p></article>)}</div></div></section>
    <section className="section shell product-range-section products-page-grid home-products-grid"><SectionHead eyebrow="" title={<><span className="title-line">Everything your facility</span><span className="title-line">needs to stay ready</span></>} copy="Browse ten practical categories, from daily housekeeping essentials to specialist machinery and replacement parts."/><CategoryGrid homepage/></section>
    <section className="section shell split-feature brand-match-section"><div><h2>Branded or generic—matched to your needs</h2><p>Not every task needs the same product or price point. Share your facility type, usage volume and budget, and we’ll help you compare appropriate branded products with cost-effective generic alternatives.</p><Link className="text-link" href="/about-us">How we work <ArrowUpRight size={16}/></Link></div><div className="feature-list">{[[ShieldCheck,"Fit for purpose","Recommendations based on the task, surface, setting and usage."],[PackageSearch,"Options for your budget","Compare established branded choices with practical alternatives."],[Cog,"Machinery support","Discuss equipment, compatible accessories and replacement-part needs."],[ClipboardList,"Simpler procurement","Bring related categories together in one clear enquiry."]].map(([I,t,c])=><article key={t as string}><span><I/></span><div><h3>{t as string}</h3><p>{c as string}</p></div></article>)}</div></section>
    <section className="section process-section"><div className="shell"><SectionHead eyebrow="" title={<><span className="title-line">From requirement</span><span className="title-line">to dependable supply</span></>}/><ol className="process-list"><li><span>01</span><h3>Tell us what your facility needs</h3><p>Share the space, task, current challenge and approximate usage or quantity.</p></li><li><span>02</span><h3>Receive tailored recommendations</h3><p>Compare suitable product types, specifications and branded or generic options.</p></li><li><span>03</span><h3>Get dependable supply and support</h3><p>Confirm availability, packaging and quotation details directly with the team.</p></li></ol></div></section>
    <section className="section shell guidance-section"><SectionHead eyebrow="" title={<><span className="title-line">Practical guidance</span><span className="title-line">for busy procurement teams</span></>}/><div className="feature-list">{[[Search,"Find the right fit faster","Narrow a broad market into options relevant to your site and routine."],[SlidersHorizontal,"Balance quality and budget","Choose the level of specification that makes sense for each requirement."],[RotateCcw,"Plan repeat supply","Discuss consumables and replenishment needs alongside one-off equipment."],[MessageSquareText,"Talk to a real person","Ask questions about intended use, compatibility, sizes and alternatives."]].map(([I,t,c])=><article key={t as string}><span><I/></span><div><h3>{t as string}</h3><p>{c as string}</p></div></article>)}</div></section>
    <section className="section shell action-strip final-action"><div><h2>Ready for clearer product options?</h2><p>Explore the product categories, request a quotation or book your free consultation call.</p></div><div><Link className="button hero-enquire" href="/products">EXPLORE PRODUCTS</Link></div></section>
    <PopularBrands />
  </>;
}

function PopularBrands() {
  return <section className="popular-brands" aria-labelledby="popular-brands-title"><div className="shell"><h2 id="popular-brands-title">Popular Brands</h2></div><div className="popular-brands-window"><div className="popular-brands-track">{[false,true].map(duplicate=><div className="popular-brands-set" aria-hidden={duplicate||undefined} key={String(duplicate)}>{popularBrandLogos.map(([name,file])=><div className="popular-brand" key={name}><Image className={`popular-brand-logo popular-brand-logo-${popularBrandShapes[file]}`} style={{transform:`scale(${popularBrandScales[file] ?? 1})`}} src={`/assets/brands/${file}`} width={140} height={140} alt={duplicate?"":name} loading="lazy" /></div>)}</div>)}</div></div></section>;
}

function HeroSlideshow({openConsult}:{openConsult:()=>void}) {
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const timer=window.setInterval(()=>setActive(current=>(current+1)%heroImages.length),5000);
    return()=>window.clearInterval(timer);
  },[]);
  const headlineIndex=active%heroHeadlines.length;
  const previousHeadlineIndex=(headlineIndex+heroHeadlines.length-1)%heroHeadlines.length;
  return <div className="hero-showcase" aria-roledescription="carousel" aria-label="Ashutosh Trade facility supply highlights">
    <div className="hero-slides" aria-hidden="true">{heroImages.map((src,index)=><div className={`hero-slide ${index===active?"active":""}`} key={src}><Image src={src} fill priority={index===0} sizes="100vw" alt="" style={{objectPosition:heroFocalPoints[index]}}/></div>)}</div>
    <div className="hero-shade"/>
    <div className="hero-overlay shell"><h1 className="hero-rotator" aria-live="polite">{heroHeadlines.map((headline,index)=><span className={`hero-rotator-single ${index===headlineIndex?"is-visible":index===previousHeadlineIndex?"is-hidden":""}`} aria-hidden={index!==headlineIndex} key={headline}>{headline}</span>)}</h1><p>Ashutosh Trade helps organizations source practical housekeeping products, hygiene essentials, cleaning machinery, spare parts and everyday consumables.</p><Link className="button hero-enquire" href="/products">EXPLORE PRODUCTS</Link></div>
  </div>;
}

function About({openConsult}:{openConsult:()=>void}) { return <>
  <section className="page-hero about-page-hero">
    <div className="shell page-hero-inner">
      <h1>A practical supply partner for You</h1>
      <div className="about-hero-copy">
        <p>At Ashutosh Trade, we supply janitorial, cleaning, and hygiene products, along with cleaning machinery, that help facilities stay clean, safe, and ready for everyday use. We work with facilities management teams to understand their requirements and source supplies and equipment that suit their cleaning routines, operational needs, and budget. Whether you need branded products or dependable generic alternatives, our approach is straightforward: provide practical choices and timely delivery, making purchasing simpler and keeping your facility well supplied.</p>
        <p>We believe effective cleaning should support both people and the environment. By exploring useful innovations and more sustainable product choices, we help customers make informed decisions that support their hygiene goals and responsible use of resources. As your supply partner, our purpose is simple: to help you create cleaner, safer environments for everyone who uses your facility.</p>
      </div>
      <div className="hero-actions"><Link className="button about-hero-action" href="/products">EXPLORE PRODUCTS</Link></div>
    </div>
  </section>
  <section className="section shell about-purpose-section"><div><span className="eyebrow">Our purpose</span><h2><span className="title-line">Help buyers choose well -</span><span className="title-line">without wasting time or budget</span></h2><p>Facility purchasing becomes difficult when specifications are unclear, alternatives are hard to compare or routine consumables come from too many sources. Ashutosh Trade helps buyers turn those scattered needs into a practical shortlist.</p><p>We listen to the facility type, intended application, expected usage and budget before discussing options. That means the recommendation starts with the customer’s real operating need rather than a generic sales list.</p></div></section>
  <section className="section section-tint"><div className="shell"><SectionHead eyebrow="Our approach" title={<><span className="title-line">Useful recommendations,</span><span className="title-line">clear alternatives, long-term support</span></>}/><div className="feature-list">{[[Search,"Understand the requirement","Start with the space, task, standards, usage and current problem."],[SlidersHorizontal,"Match the right level","Compare recognized branded products with cost-effective generic alternatives."],[ClipboardList,"Confirm the details","Verify specifications, packaging, compatibility and availability before supply."],[RotateCcw,"Support ongoing needs","Build a relationship that makes repeat purchasing and replenishment simpler."]].map(([I,t,c])=><article key={t as string}><span><I/></span><div><h3>{t as string}</h3><p>{c as string}</p></div></article>)}</div></div></section>
  <section className="section shell two-column"><div><span className="eyebrow">Industries served</span><h2><span className="title-line">Different facilities.</span><span className="title-line">One practical way to buy.</span></h2></div><div><p>Product enquiries are welcome from hospitals and healthcare facilities, schools and colleges, hotels and resorts, restaurants, corporate offices, commercial buildings, shopping complexes and facility-management companies.</p><p>Our mission is simple: help organizations keep facilities clean, safe and presentable through practical advice, suitable products and dependable supply relationships.</p></div></section>
  </>; }

function ProductsOverview({openConsult}:{openConsult:()=>void}) { return <div className="products-index-page">
  <section className="products-index-hero" aria-labelledby="products-page-title">
    <div className="shell products-index-hero-layout">
      <div className="products-index-hero-copy">
        <h1 id="products-page-title"><span>Product</span><span>Categories</span></h1>
        <p>Practical supply categories for cleaner, safer and better-prepared facilities—from everyday essentials to specialist equipment.</p>
      </div>
      <div className="products-index-hero-art" aria-hidden="true">
        <span className="clc-orbit clc-orbit-one"/><span className="clc-orbit clc-orbit-two"/>
        <span className="products-index-icon"><PackageSearch/></span>
        <span className="products-index-dot products-index-dot-one"/><span className="products-index-dot products-index-dot-two"/><span className="products-index-dot products-index-dot-three"/>
      </div>
    </div>
  </section>
  <section className="section shell product-range-section products-page-grid products-index-catalogue" aria-label="Product categories">
    <CategoryGrid homepage/>
  </section>
  <section className="section requirement-band products-requirement products-index-enquiry"><div className="shell two-column"><div><span className="clc-kicker">Matched to your requirement</span><h2>Packaging, specifications, brands and alternatives can vary.</h2></div><div><p>Tell us what the product will be used for, expected usage volume and whether you want branded, generic or both kinds of options. We’ll discuss relevant choices and verify availability before quoting.</p><button className="button hero-enquire products-enquire" type="button" onClick={openConsult}>ENQUIRE NOW</button></div></div></section>
</div>; }

function CategoryPage({slug,openConsult}:{slug:string,openConsult:()=>void}) {
  const category=categoryBySlug[slug]; const [type,setType]=useState("all"); if(!category)return null;
  const placeholderPage=placeholderCategoryPages[slug];
  if(false && slug==="cleaning-laundry-chemicals") return <div className="clc-detail-page">
    <section className="clc-category-hero" aria-labelledby="cleaning-laundry-chemicals-title">
      <div className="shell clc-hero-layout">
        <div className="clc-hero-copy">
          <nav className="clc-breadcrumbs" aria-label="Breadcrumb"><Link href="/products">Products</Link><span>/</span><span aria-current="page">Cleaning & Laundry</span></nav>
          <span className="clc-kicker">Category 01 · Professional care</span>
          <h1 id="cleaning-laundry-chemicals-title"><span>Cleaning &</span><span>Laundry Chemicals</span></h1>
          <p>A focused collection for everyday cleaning routines, laundry operations and demanding facility-care environments.</p>
          <div className="clc-hero-tags" aria-label="Category highlights"><span>Cleaning</span><span>Laundry</span><span>Institutional use</span></div>
        </div>
        <div className="clc-hero-art" aria-hidden="true">
          <span className="clc-orbit clc-orbit-one"/><span className="clc-orbit clc-orbit-two"/>
          <span className="clc-hero-number">01</span>
          <span className="clc-hero-icon"><FlaskConical/></span>
          <span className="clc-bubble clc-bubble-one"/><span className="clc-bubble clc-bubble-two"/><span className="clc-bubble clc-bubble-three"/>
        </div>
      </div>
      <div className="clc-wave" aria-hidden="true"/>
    </section>
    <section className="clc-catalogue-section" aria-labelledby="clc-catalogue-title">
      <div className="shell">
        <div className="clc-catalogue-heading"><div><span className="clc-kicker">Product catalogue</span><h2 id="clc-catalogue-title">Explore the collection</h2></div><div className="clc-count"><strong>30</strong><span>product spaces</span></div></div>
        <CategoryPlaceholderGrid prefix="CLC" count={30}/>
      </div>
    </section>
    <section className="clc-enquiry-band"><div className="shell"><div><span className="clc-kicker">Need help choosing?</span><h2>Tell us what the product needs to do.</h2></div><Link className="clc-enquiry-link" href="/contact?type=quote&category=cleaning-laundry-chemicals">Request recommendations <ArrowUpRight/></Link></div></section>
  </div>;
  if(slug==="cleaning-tools-equipment") return <div className="products-index-page tools-category-page category-cleaning-tools-equipment">
    <section className="products-index-hero" aria-labelledby="cleaning-tools-equipment-title">
      <div className="shell products-index-hero-layout">
        <div className="products-index-hero-copy">
          <h1 id="cleaning-tools-equipment-title"><span>Cleaning Tools, Safety</span><span>&amp; Utility</span></h1>
        </div>
        <div className="products-index-hero-art" aria-hidden="true">
          <span className="clc-orbit clc-orbit-one"/><span className="clc-orbit clc-orbit-two"/>
          <span className="products-index-icon"><BrushCleaning/></span>
          <span className="products-index-dot products-index-dot-one"/><span className="products-index-dot products-index-dot-two"/><span className="products-index-dot products-index-dot-three"/>
        </div>
      </div>
    </section>
    <section className="section shell product-range-section products-page-grid products-index-catalogue simplified-category-page static-category-range tools-category-catalogue" aria-label="Cleaning Tools, Safety & Utility product spaces">
      <CategoryPlaceholderGrid prefix="CTE" count={41}/>
    </section>
  </div>;
  if(placeholderPage) return <div className={`products-index-page tools-category-page category-${slug}`}>
    <section className="products-index-hero" aria-labelledby={`${slug}-title`}>
      <div className="shell products-index-hero-layout">
        <div className="products-index-hero-copy"><h1 id={`${slug}-title`}>{placeholderPage.title}</h1></div>
        <div className="products-index-hero-art" aria-hidden="true"><span className="clc-orbit clc-orbit-one"/><span className="clc-orbit clc-orbit-two"/><span className="products-index-icon"><Icon name={category.icon}/></span><span className="products-index-dot products-index-dot-one"/><span className="products-index-dot products-index-dot-two"/><span className="products-index-dot products-index-dot-three"/></div>
      </div>
    </section>
    <section className="section shell product-range-section products-page-grid products-index-catalogue simplified-category-page static-category-range tools-category-catalogue" aria-label={`${placeholderPage.title} product spaces`}><CategoryPlaceholderGrid prefix={placeholderPage.prefix} count={placeholderPage.prefix==="CLC"?47:placeholderPage.prefix==="MSP"?30:placeholderPage.prefix==="DS"?9:placeholderPage.prefix==="PD"?18:placeholderPage.prefix==="HHS"?11:placeholderPage.prefix==="PCS"?3:15}/></section>
  </div>;
  const items=products.filter(p=>p.category===slug && (type==="all"||p.type===type));
  return <><section className="page-hero"><div className="shell"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span aria-current="page">{category.shortName}</span></nav><div className="page-hero-grid"><div><span className="eyebrow">Product category</span><h1>{category.name}</h1><p>{category.intro}</p><div className="hero-actions"><Link className="button primary" href={`/contact?type=quote&category=${category.slug}`}>Ask About This Category</Link></div></div><span className="large-icon"><Icon name={category.icon} size={50}/></span></div></div></section>
    <section className="section shell category-layout"><aside className="use-panel"><h2>Typical applications</h2><ul>{category.uses.map(u=><li key={u}><Check size={17}/>{u}</li>)}</ul><h3>Common product examples</h3><p>{category.examples.join(", ")}.</p><h3>Suitable for</h3><p>Hotels, hospitals, schools, offices, restaurants, commercial buildings and facility-management teams, depending on the product.</p><h3>Buying considerations</h3><p>Consider the task, surface or equipment compatibility, usage volume, packaging size, storage, staff routines and budget.</p><p className="sample-note">Branded and generic options can be discussed. Examples do not confirm inventory, specifications or performance.</p></aside><div><div className="category-products-heading"><div><span className="eyebrow">Illustrative products</span><h2>Product types in this category</h2></div><div className="filter-field"><label>Option type</label><Select value={type} onValueChange={v=>setType(v??"all")}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">All options</SelectItem><SelectItem value="Branded option">Branded option</SelectItem><SelectItem value="Generic option">Generic option</SelectItem></SelectContent></Select></div></div><ProductGrid items={items}/></div></section>
    <section className="section section-tint"><div className="shell"><SectionHead eyebrow="Related categories" title="Continue exploring"/><div className="related-links">{category.related.map(r=>{const c=categoryBySlug[r];return <Link key={r} href={`/products/${r}`}><span><Icon name={c.icon}/></span><strong>{c.shortName}</strong><ArrowUpRight/></Link>})}</div></div></section>
    <section className="section shell action-strip"><div><h2>Have a product requirement?</h2><p>Share the use case and ask for relevant branded or generic options.</p></div><div><Link className="button primary" href="https://www.ashutoshtrade.com.np/contact?type=quote#enquiry-form">Request a Quote</Link><Link className="button secondary" href="/contact">Contact Us</Link></div></section>
  </>;
}

function CategoryPlaceholderGrid({prefix,count=15}:{prefix:string,count?:number}) {
  const [selected,setSelected]=useState<readonly [string,string]|null>(null);
  const [zoomed,setZoomed]=useState(false);
  const [pan,setPan]=useState({x:0,y:0});
  const [dragging,setDragging]=useState(false);
  const dragStart=useRef<{x:number,y:number,panX:number,panY:number}|null>(null);
  const dragMoved=useRef(false);
  const imageRef=useRef<HTMLImageElement>(null);
  const resetZoom=()=>{setSelected(null);setZoomed(false);setPan({x:0,y:0});setDragging(false);dragStart.current=null};
  const withinImage=(x:number,y:number)=>{const bounds=imageRef.current?.getBoundingClientRect();return !!bounds&&x>=bounds.left&&x<=bounds.right&&y>=bounds.top&&y<=bounds.bottom};
  return <><div className="category-grid cleaning-placeholder-grid">{Array.from({length:count},(_,index)=>{
    const productNumber=index+1;
    const item=prefix==="CLC"?clcPlaceholders[index]:prefix==="WGB"?wgbPlaceholders[index]:prefix==="MSP"?mspPlaceholders[index]:prefix==="ACF"?acfPlaceholders[index]:prefix==="CTE"?ctePlaceholders[index]:prefix==="DS"?dsPlaceholders[index]:prefix==="PD"?pdPlaceholders[index]:prefix==="HHS"?hhsPlaceholders[index]:prefix==="PCS"?pcsPlaceholders[index]:prefix==="RAGA"?ragaPlaceholders[index]:null;
    const assetPath=prefix==="ACF"?`/assets/${item?.[0]??""}`:`/assets/${prefix.toLowerCase()}/${item?.[0]??""}`;
    return <article className="category-card" key={productNumber}><div className={`category-media${item?" is-clickable":""}`} onClick={()=>item&&(setSelected([assetPath.replace("/assets/",""),item[1]]),setZoomed(false),setPan({x:0,y:0}))} onKeyDown={event=>{if(item&&(event.key==="Enter"||event.key===" ")){event.preventDefault();setSelected([assetPath.replace("/assets/",""),item[1]]);setZoomed(false);setPan({x:0,y:0})}}} role={item?"button":undefined} tabIndex={item?0:undefined}>{item?<Image className={`${prefix==="CLC"&&productNumber===2?"clc-image-reduced ":""}${prefix==="CLC"&&productNumber===3?"clc-image-third ":""}${prefix==="CLC"&&(productNumber===16||productNumber===17||productNumber===18)?"clc-image-box-fit ":""}${prefix==="CLC"&&productNumber===25?"clc-image-twentyfifth ":""}${prefix==="CLC"&&productNumber===31?"clc-image-thirtyfirst":""}`} src={assetPath} fill sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw" alt={item[1]}/>:<span className="placeholder-sequence">{String(productNumber).padStart(2,"0")}</span>}</div><h3>{item?item[1]:`${prefix}-${productNumber}`}</h3></article>;
  })}</div>{selected&&<Dialog open onOpenChange={open=>{if(!open)resetZoom()}}><DialogContent className="clc-image-dialog" onInteractOutside={resetZoom}>
    <div className={`clc-image-full${zoomed?" is-zoomed":""}${dragging?" is-dragging":""}`}
      onPointerDown={event=>{if(!zoomed||!withinImage(event.clientX,event.clientY))return;event.preventDefault();dragStart.current={x:event.clientX,y:event.clientY,panX:pan.x,panY:pan.y};dragMoved.current=false;setDragging(true);event.currentTarget.setPointerCapture(event.pointerId)}}
      onPointerMove={event=>{const start=dragStart.current;if(!start)return;const dx=event.clientX-start.x;const dy=event.clientY-start.y;if(Math.abs(dx)>3||Math.abs(dy)>3)dragMoved.current=true;setPan({x:start.panX+dx,y:start.panY+dy})}}
      onPointerUp={event=>{dragStart.current=null;setDragging(false);if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId)}}
      onPointerCancel={()=>{dragStart.current=null;setDragging(false)}}
      onClick={event=>{if(dragMoved.current){dragMoved.current=false;return}if(!withinImage(event.clientX,event.clientY)){resetZoom();return}setZoomed(value=>!value);setPan({x:0,y:0})}}>
      {/* A native image keeps its intrinsic dimensions; the fitted and pixel-size states share one center. */}
      <img ref={imageRef} src={`/assets/${selected[0]}`} alt={selected[1]} draggable={false} style={zoomed?{left:`calc(50% + ${pan.x}px)`,top:`calc(50% + ${pan.y}px)`}:undefined}/>
    </div>
  </DialogContent></Dialog>}</>;
}

function Contact({openConsult}:{openConsult:()=>void}) {
  const params=typeof window!=="undefined"?new URLSearchParams(window.location.search):null;
  const enquiryType=params?.get("type")==="quote"?"Product quotation":"General enquiry";
  const initialCategory=params?.get("category")&&categoryBySlug[params.get("category")!]?categoryBySlug[params.get("category")!].slug:"none";
  const initialProduct=params?.get("product")&&productById[params.get("product")!]?params.get("product")!:"none";
  const [fields,setFields]=useState({enquiryType,category:initialCategory,product:initialProduct});
  return <><section className="section shell contact-layout"><h1 className="sr-only">Contact Ashutosh Trade</h1><div><ul className="contact-detail-list"><li><MapPin/><div><strong>Location</strong><span>{business.location}</span></div></li><li><Phone/><div><strong>Phone</strong><span>{business.phone||"A public phone number has not yet been supplied."}, 9715556165</span></div></li><li><Mail/><div><strong>Email</strong><span>{business.email||"A public email address has not yet been supplied."} aashutoshtrade@gmail.com</span></div></li><li><Clock/><div><strong>Business hours</strong><span>{business.businessHours||"Business hours have not yet been supplied."}</span></div></li></ul><div className="contact-social-icons" aria-label="Social media channels">{[["Facebook","facebook.png","https://facebook.com/ashutosh.trade"],["Instagram","instagram.png","https://instagram.com/ashutosh.trade"],["TikTok","tiktok.png","https://tiktok.com/@ashutosh.trade"]].map(([label,file,url])=><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} key={label}><Image src={`/assets/${file}`} width={36} height={36} alt=""/></a>)}</div></div></section>
    <section className="section section-tint" id="enquiry-form"><div className="shell form-shell"><InquiryForm fields={fields} setFields={setFields}/></div></section>
    <section className="section shell faq-section"><SectionHead eyebrow="Frequently asked questions" title="Useful details before you enquire"/><Accordion type="single" collapsible>{[
      ["Can you help me choose between branded and generic products?","Yes. Share the intended use, facility type, usage volume and budget. Ashutosh Trade can discuss both recognized branded products and cost-effective generic alternatives where available."],
      ["Are the products shown on the website confirmed in stock?","No. The website shows realistic product types, not a live inventory. Availability, brands, packaging, specifications and prices are confirmed during enquiry."],
      ["Can I request machinery spare parts?","Yes. Include the machine type, model or any part reference you have. Compatibility must be confirmed before supply."],
      ["Do you supply institutional buyers?","The site is designed for hospitals, schools, hotels, offices, restaurants, commercial facilities and facility-management companies. Share your requirement for a tailored response."],
      ["What is the free consultation call?","It is a separate digital marketing consultation. We’ll analyze your business and create a customized plan you can start implementing immediately."],
    ].map(([q,a],i)=><AccordionItem value={`contact-faq-${i}`} key={q}><AccordionTrigger className="faq-trigger">{q}</AccordionTrigger><AccordionContent><p>{a}</p></AccordionContent></AccordionItem>)}</Accordion></section>
  </>;
}

function InquiryForm({fields,setFields}:{fields:{enquiryType:string,category:string,product:string},setFields:(v:{enquiryType:string,category:string,product:string})=>void}) {
  const [status,setStatus]=useState<"idle"|"loading"|"success"|"error">("idle"); const [error,setError]=useState("");
  const submit=async(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();if(status==="loading"||status==="success")return;setStatus("loading");setError("");const form=event.currentTarget;const payload=Object.fromEntries(new FormData(form).entries());void sendFormSubmission({...payload,...fields,"Form type":"Product enquiry","_subject":"New Ashutosh Trade website enquiry","_template":"table","_replyto":String(payload.email||""),"_url":window.location.href,"_honey":String(payload.website||"")}).catch(error=>console.error("Enquiry delivery failed after submission",error));form.reset();setFields({enquiryType:"General enquiry",category:"none",product:"none"});setStatus("success")};
  return <><form className="form-card" onSubmit={submit} aria-describedby="form-status"><div className="form-heading"><span className="eyebrow">Enquiry form</span><h2>How can we help?</h2><p>Required fields are marked with an asterisk.</p></div><div className="form-grid"><Field label="Full name *" name="fullName" required/><Field label="Organization *" name="organization" required/><Field label="Email *" name="email" type="email" required/><Field label="Phone" name="phone" type="tel"/><SelectField label="Enquiry type *" value={fields.enquiryType} onChange={v=>setFields({...fields,enquiryType:v})} options={["General enquiry","Product quotation","Product information"]}/><SelectField label="Product category" value={fields.category} onChange={v=>setFields({...fields,category:v})} options={["none",...categories.map(c=>c.slug)]} labels={{none:"Not selected",...Object.fromEntries(categories.map(c=>[c.slug,c.shortName]))}}/><SelectField label="Selected product" value={fields.product} onChange={v=>setFields({...fields,product:v})} options={["none",...products.map(p=>p.id)]} labels={{none:"Not selected",...Object.fromEntries(products.map(p=>[p.id,p.name]))}} className="full"/><label className="field full"><span>Message *</span><textarea name="message" required minLength={10} rows={6} placeholder="Include the product, intended use, quantity or packaging details you already know."/></label><label className="hp" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div><button className="button primary submit-button" disabled={status==="loading"}>{status==="loading"?"Sending…":"Send Enquiry"}<Send size={17}/></button><FormStatus status={status==="success"?"idle":status} error={error} id="form-status" success=""/></form><Dialog open={status==="success"} onOpenChange={open=>{if(!open)setStatus("idle")}}><DialogContent className="enquiry-success-dialog"><div className="success-panel"><CheckCircle2/><DialogTitle>Thank You!</DialogTitle><DialogDescription>You enquiry was received.<br/>We will follow up after reviewing it.</DialogDescription><button className="button secondary" onClick={()=>setStatus("idle")}>Close</button></div></DialogContent></Dialog></>;
}

function ConsultationDialog({open,setOpen}:{open:boolean,setOpen:(open:boolean)=>void}) {
  const [status,setStatus]=useState<"idle"|"loading"|"success"|"error">("idle"); const [error,setError]=useState(""); const [interest,setInterest]=useState<string[]>([]); const [contactMethod,setContactMethod]=useState("Phone"); const [consent,setConsent]=useState(false);
  const toggleInterest=(slug:string,checked:boolean)=>setInterest(current=>checked?[...current,slug]:current.filter(item=>item!==slug));
  const submit=async(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();if(status==="loading"||status==="success")return;if(!interest.length){setStatus("error");setError("Select at least one product category of interest.");return}if(!consent){setStatus("error");setError("Please confirm that Ashutosh Trade may contact you about this request.");return}setStatus("loading");setError("");const payload=Object.fromEntries(new FormData(event.currentTarget).entries());try{await sendFormSubmission({...payload,"Form type":"Consultation request","Product categories":interest.join(", "),"Preferred contact":contactMethod,"Consent to contact":"Yes","Timezone":"Asia/Kathmandu","_subject":"New Ashutosh Trade consultation request","_template":"table","_replyto":String(payload.email||""),"_url":window.location.href,"_honey":String(payload.website||"")});setStatus("success")}catch(e){setStatus("error");setError(e instanceof Error?e.message:"Your consultation request could not be sent.")}};
  return <Dialog open={open} onOpenChange={setOpen}><DialogContent className="consult-dialog"><DialogHeader><span className="eyebrow">Free consultation request</span><DialogTitle>Get a customized digital marketing plan</DialogTitle><DialogDescription>{consultationMessage}</DialogDescription></DialogHeader>{status==="success"?<div className="success-panel"><CheckCircle2/><h3>Your request is received</h3><p>We’ll review what you shared and contact you to confirm the consultation time.</p><button className="button secondary" onClick={()=>setOpen(false)}>Close</button></div>:<form onSubmit={submit} noValidate><div className="form-grid"><Field label="Full name *" name="fullName" required/><Field label="Business / organization *" name="organization" required/><Field label="Phone number *" name="phone" type="tel" required/><Field label="Email address *" name="email" type="email" required/><Field label="Business or facility type *" name="businessType" required/><SelectField label="Preferred contact method *" value={contactMethod} onChange={setContactMethod} options={["Phone","Email","WhatsApp"]}/><fieldset className="field full interest-field"><legend>Product categories of interest *</legend><div className="interest-grid">{categories.map(category=><label key={category.slug}><Checkbox checked={interest.includes(category.slug)} onCheckedChange={checked=>toggleInterest(category.slug,checked===true)} aria-label={category.shortName}/><span>{category.shortName}</span></label>)}</div></fieldset><label className="field full"><span>Main requirement or marketing challenge *</span><textarea name="message" required minLength={10} rows={4} placeholder="Tell us what you want to improve, what is currently difficult and what a useful outcome would look like."/></label><Field label="Preferred date *" name="preferredDate" type="date" required min={new Date().toISOString().slice(0,10)}/><Field label="Preferred time *" name="preferredTime" type="time" required/><label className="field full"><span>Additional notes</span><textarea name="additionalNotes" rows={3}/></label><label className="consent-row field full"><Checkbox checked={consent} onCheckedChange={checked=>setConsent(checked===true)} aria-label="Consent to be contacted"/><span>I agree that Ashutosh Trade may contact me about this request. *</span></label><label className="hp" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div><p className="timezone-note">Timezone: Asia/Kathmandu. Your preferred time is a request and will be confirmed after follow-up.</p><button className="button primary submit-button" disabled={status==="loading"}>{status==="loading"?"Sending request…":"Submit request"}</button><FormStatus status={status} error={error} id="consult-status" success=""/></form>}</DialogContent></Dialog>;
}

function CategoryGrid({detailed=false,homepage=false,staticDisplay=false}:{detailed?:boolean,homepage?:boolean,staticDisplay?:boolean}) {
  const visibleCategories=categories
    .map((category,index)=>({category,index}))
    .filter(({category})=>!homepage||category.slug!=="guest-room-amenities");
  return <div className={`category-grid ${detailed?"detailed":""}`}>{visibleCategories.map(({category:c,index})=>{
    const displayName=homepage&&c.slug==="linens-guest-apparel"?"Room Amenities & Guest Apparel":detailed?c.name:c.shortName;
    const headingLines=homepageCategoryHeadings[c.slug];
    const heading=homepage&&headingLines?headingLines.filter(Boolean).join(" "):displayName;
    return <article className="category-card" key={c.slug}><Link className={`category-media tone-${index%5}`} href={`/products/${c.slug}`} aria-label={`View ${displayName}`}><Image src={categoryImages[c.slug]} fill sizes={detailed?"(max-width: 760px) 100vw, 33vw":"(max-width: 520px) 100vw, (max-width: 760px) 50vw, 33vw"} alt={`${displayName} product examples`}/>{detailed&&<span className="category-icon"><Icon name={c.icon} size={32}/></span>}</Link><h3>{heading}</h3>{homepage&&!staticDisplay&&<div className="category-hover-copy"><p>{homepageCategoryDescriptions[c.slug]}</p><p className="category-hover-examples"><strong>May include:</strong> {homepageCategoryExamples[c.slug]}</p></div>}{!homepage&&<p>{c.description}</p>}{detailed&&<p className="examples"><strong>May include:</strong> {c.examples.join(", ")}.</p>}{!homepage&&<Link className="button secondary card-button" href={`/products/${c.slug}`}>View Products</Link>}</article>
  })}</div>;
}

function ProductGrid({items}:{items:Product[]}) { return <div className="product-grid">{items.map(p=>{const c=categoryBySlug[p.category];return <article className="product-card" key={p.id}><div className="product-visual" aria-label={`${p.name} product image`}><Image src={p.image} fill sizes="(max-width: 760px) 50vw, 25vw" alt={p.imageAlt}/><span className="product-icon"><Icon name={c.icon} size={30}/></span><small>{p.id}</small></div><div className="product-body"><div className="badge-row"><span className="sample-badge">Sample item</span><span className="type-badge">{p.type}</span></div><h3>{p.name}</h3><p>{p.description}</p><dl className="product-meta"><div><dt>Specifications</dt><dd>Confirm on enquiry</dd></div><div><dt>Packaging</dt><dd>Confirm on enquiry</dd></div></dl><div className="card-actions"><Link href="https://www.ashutoshtrade.com.np/contact?type=quote#enquiry-form">Request a Quote</Link></div></div></article>})}</div>; }

function SectionHead({eyebrow,title,copy,action}:{eyebrow:string,title:React.ReactNode,copy?:string,action?:React.ReactNode}) { return <div className="section-head"><div>{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{copy&&<p>{copy}</p>}</div>{action}</div>; }
function PageHero({eyebrow,title,copy,actions}:{eyebrow:string,title:string,copy:string,actions?:React.ReactNode}) { return <section className="page-hero"><div className="shell page-hero-inner"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p>{actions&&<div className="hero-actions">{actions}</div>}</div></section>; }

function LegalPage({kind}:{kind:"privacy"|"terms"}) {
  const privacy=kind==="privacy";
  return <PageHero eyebrow="Ashutosh Trade" title={privacy?"Privacy Policy":"Terms"} copy={privacy?"For information about how details submitted through this website are handled, please contact Ashutosh Trade directly.":"For the current terms that apply to quotations, products, delivery and support, please contact Ashutosh Trade directly."} actions={<Link className="button secondary" href="/contact">Contact Us</Link>}/>;
}

function Footer() {return <footer className="site-footer"><div className="shell footer-grid"><div className="footer-intro"><Link className="brand logo-brand footer-brand" href="/" aria-label="Ashutosh Trade home"><Image src="/assets/ashutosh-trade-logo-white.png" width={668} height={203} alt="Ashutosh Trade"/></Link><p>A Kathmandu-based supplier of housekeeping products, facility essentials, cleaning machinery and related consumables, accessories and spare parts.</p></div><div className="footer-main-links">{mainLinks.filter(([h])=>h!=="/contact").map(([h,l])=><Link href={h} key={h}>{l}</Link>)}</div><div className="footer-product-links"><h2>Product Categories</h2><div className="footer-category-links">{categories.filter(c=>c.slug!=="guest-room-amenities").map(c=><Link href={`/products/${c.slug}`} key={c.slug}>{navigationCategoryName(c.slug,c.shortName)}</Link>)}</div></div><div><h2>CONTACT</h2><p className="footer-contact-line"><MapPin aria-hidden="true"/><span>{business.location}</span></p><p className="footer-contact-line"><Phone aria-hidden="true"/><span>{business.phone||"Phone number not yet supplied."}, 9715556165</span></p><p className="footer-contact-line"><Mail aria-hidden="true"/><span>{business.email||"Email address not yet supplied."}</span></p><p className="footer-contact-line"><Clock aria-hidden="true"/><span>{business.businessHours||"Operating hours not yet supplied."}</span></p><div className="social-icons" aria-label="Social media channels">{[["Facebook","facebookw.png","facebook.png","https://facebook.com/ashutosh.trade"],["Instagram","instagramw.png","instagram.png","https://instagram.com/ashutosh.trade"],["TikTok","tiktokw.png","tiktok.png","https://tiktok.com/@ashutosh.trade"]].map(([label,whiteFile,colorFile,url])=><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} key={label}><span><Image className="social-icon-white" src={`/assets/${whiteFile}`} width={22} height={22} alt=""/><Image className="social-icon-color" src={`/assets/${colorFile}`} width={22} height={22} alt=""/></span></a>)}</div></div></div><div className="shell footer-legal-links"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms</Link></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Ashutosh Trade. All rights reserved.</span><div className="footer-proof" aria-label="Ashutosh Trade service benefits"><span><Check aria-hidden="true"/>Tailored recommendations</span><span><Check aria-hidden="true"/>Branded or generic</span><span><Check aria-hidden="true"/>Dependable support</span></div></div></footer>}

function Field({label,name,type="text",required,placeholder,min}:{label:string,name:string,type?:string,required?:boolean,placeholder?:string,min?:string}) {return <label className="field"><span>{label}</span><input name={name} type={type} required={required} placeholder={placeholder} min={min}/></label>}
function SelectField({label,value,onChange,options,labels={},className=""}:{label:string,value:string,onChange:(v:string)=>void,options:string[],labels?:Record<string,string>,className?:string}) {return <div className={`field ${className}`}><span>{label}</span><Select value={value} onValueChange={v=>onChange(v??options[0])}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>{options.map(o=><SelectItem key={o} value={o}>{labels[o]||o}</SelectItem>)}</SelectContent></Select></div>}
function FormStatus({status,error,id,success}:{status:string,error:string,id:string,success:string}) {if(status!=="success"&&status!=="error")return <p id={id} className="sr-only" aria-live="polite">{status==="loading"?"Submitting form":""}</p>;return <div id={id} className={`form-status ${status}`} role={status==="error"?"alert":"status"}>{status==="success"?<CheckCircle2/>:<AlertCircle/>}<p>{status==="success"?success:error}</p></div>}
