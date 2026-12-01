"use client";

import { Button } from "@/components/tailgrids/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/tailgrids/dialog";
import { Input } from "@/components/tailgrids/input";
import { Label } from "@/components/tailgrids/label";
import { Textarea } from "@/components/tailgrids/text-area";
import { TextField } from "@/components/tailgrids/text-field";

export default function DialogCollectInputPreview() {
  return (
    <DialogTrigger>
      <Button>Edit Profile</Button>

      <Dialog>
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>

        <form className="flex flex-col gap-4">
          <TextField className="flex flex-col gap-1.5">
            <Label>Name</Label>
            <Input placeholder="Enter your name" className="w-full" autoFocus />
          </TextField>

          <TextField className="flex flex-col gap-1.5">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="Enter your email"
              className="w-full"
            />
          </TextField>

          <TextField className="flex flex-col gap-1.5">
            <Label>Bio</Label>
            <Textarea
              rows={3}
              placeholder="Tell us about yourself"
              className="w-full"
            />
          </TextField>
        </form>

        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <Button slot="close">Save Changes</Button>
        </DialogFooter>
      </Dialog>
    </DialogTrigger>
  );
}
