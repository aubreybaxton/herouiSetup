"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
} from "@heroui/drawer";

import { Button } from "@heroui/button";
import {Accordion, AccordionItem} from "@heroui/accordion";
import { Link } from "@heroui/link";
import { LayoutDashboard, Code, Headset, CalendarDays } from "lucide-react";
import { PanelRightClose } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen]=useState(false);
  const [placement, setPlacement] = useState("left");

  const itemClasses = {
    base: "py-0 w-full",
    title: "font-normal text-medium",
    trigger: " py-0 data-[hover=true]:bg-blue-500 rounded-lg h-14 flex items-center",
    indicator: "text-medium",
    content: "text-small ",
  };

  return (
    <>
      <Button onPress={() => setOpen(true)}>
        <PanelRightClose />
      </Button>
      <Drawer
        isOpen={open}
        placement='left'
        size="xs"
        onOpenChange={setOpen}
      >
        <DrawerContent className="">
          {(onClose) => (
            <>
              <DrawerHeader className="flex flex-col gap-1 text-xl">
                Trustvora
              </DrawerHeader>
              <DrawerBody>
                <Link
                  className="px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                  href="/"
                >
                  {" "}
                  <LayoutDashboard className="mr-4" />
                  Home
                </Link>

                <Accordion
                  className="p-2 flex flex-col gap-1 w-full max-w-[300px]"
                  itemClasses={itemClasses}
                  showDivider={false}
                  variant="light"
                >
                  <AccordionItem
                    key="1"
                    aria-label="Accordion 1"
                    startContent={<Code className="mr-4 text-blue-500" />}
                    title="Developer"
                  >
                    <Link
                      className="w-full px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                      href="/dev"
                    >
                      {" "}
                      <Code className="mr-4" />
                      Home
                    </Link>
                    <Link
                      className=" w-full px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                      href="/dev"
                    >
                      {" "}
                      <Code className="mr-4" />
                      Bug
                    </Link>
                    <Link
                      className=" w-full px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                      href="/dev"
                    >
                      {" "}
                      <Code className="mr-4" />
                      Feature
                    </Link>
                    <Link
                      className=" w-full px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                      href="/dev"
                    >
                      {" "}
                      <Code className="mr-4" />
                      Sprint
                    </Link>
                  </AccordionItem>
                  <AccordionItem key="2" aria-label="Support" title="Support">
                    <Link
                      className="w-full px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                      href="/support"
                    >
                      {" "}
                      <Code className="mr-4" />
                      Home
                    </Link>
                  </AccordionItem>
                  <AccordionItem
                    key="3"
                    aria-label="Accordion 3"
                    title="Accordion 3"
                  >
                    test3
                  </AccordionItem>
                </Accordion>
                <Link
                  className="px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                  href="/support"
                >
                  {" "}
                  <Headset className="mr-4" />
                  Support
                </Link>
                <Link
                  className="px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                  href="/"
                >
                  {" "}
                  <CalendarDays className="mr-4" />
                  Calender
                </Link>
                <Link
                  className="px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                  href="/docs"
                >
                  {" "}
                  Docs
                </Link>
                <Link
                  className="px-4 py-2 hover:bg-sky-600 hover:rounded-lg hover:text-white"
                  href="/user"
                >
                  {" "}
                  <CalendarDays className="mr-4" />
                  User
                </Link>
              </DrawerBody>
              {/* <DrawerFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="primary" onPress={onClose}>
                  Action
                </Button>
              </DrawerFooter> */}
            </>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
}
