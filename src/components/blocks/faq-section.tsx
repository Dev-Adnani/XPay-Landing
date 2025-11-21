import { Check, PhoneCall } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { handleExternalRedirect } from "@/lib/utils";

function FAQ() {
  return (
    <div className="w-full py-12" data-faqs>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          <div className="flex gap-6 sm:gap-8 lg:gap-10 flex-col">
            <div className="flex gap-3 sm:gap-4 flex-col">
              <div>
                <Badge variant="outline">FAQ</Badge>
              </div>
              <div className="flex gap-2 flex-col">
                <h4 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular">
                  FAQs
                </h4>
                <p className="text-base sm:text-lg max-w-xl lg:max-w-lg leading-relaxed tracking-tight text-muted-foreground text-left">
                  Have questions about xPay? Find answers to the most commonly asked questions below.
                </p>
              </div>
              <div className="">
                <Button 
                  className="gap-2 sm:gap-4 text-sm sm:text-base" 
                  variant="outline"
                  onClick={handleExternalRedirect}
                >
                  Any questions? Reach out <PhoneCall className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
            </div>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="problem">
              <AccordionTrigger>
                What problem does xPay solve?
              </AccordionTrigger>
              <AccordionContent>
                xPay provides global SaaS companies with the tools to expand internationally in the click of a button. We provide end to end billing operations including sales tax and payments. We do this by maintaining a global partner network that helps us price and sell your goods in local currencies.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="countries">
              <AccordionTrigger>
                Which countries is xPay currently available in?
              </AccordionTrigger>
              <AccordionContent>
                xPay is currently compatible from 160+ countries including United States, India, United Kingdom, Germany, France, Canada, Austria, Singapore, Vietnam, Philippines, Indonesia, United Arab Emirates, Japan and most countries in EU.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="pricing">
              <AccordionTrigger>
                What is xPay's pricing?
              </AccordionTrigger>
              <AccordionContent>
                We charge a monthly subscription fee and take a small cut of the transaction. However, we're also open to customizing our pricing. Please reach out at hello@xpaycheckout.com
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

export { FAQ };
