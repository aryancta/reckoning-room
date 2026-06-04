"use client";

import * as React from "react";
import Link from "next/link";
import {
  KeyRound,
  Eye,
  EyeOff,
  Save,
  Trash2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/toast";
import {
  clearKeys,
  readKeys,
  writeKeys,
  type ApiKeys,
} from "@/lib/storage";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { toast } = useToast();
  const [keys, setKeys] = React.useState<ApiKeys>({ gemini: "", anthropic: "" });
  const [show, setShow] = React.useState({ gemini: false, anthropic: false });
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setKeys(readKeys());
    setHydrated(true);
  }, []);

  function save() {
    writeKeys({
      gemini: keys.gemini.trim(),
      anthropic: keys.anthropic.trim(),
    });
    toast({
      title: "Keys saved",
      description: "Stored in this browser only. Never sent to our servers.",
      variant: "success",
    });
  }

  function reset() {
    clearKeys();
    setKeys({ gemini: "", anthropic: "" });
    toast({ title: "Keys cleared", variant: "default" });
  }

  return (
    <div className="container max-w-3xl py-12 md:py-16">
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-primary" />
          <h1 className="font-serif text-3xl font-semibold">Settings</h1>
        </div>
        <p className="text-muted-foreground">
          Add your own API keys to run a live panel against your exact idea.
          Without keys, the room runs in demo mode with a seeded panel.
        </p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
        <p className="text-emerald-700 dark:text-emerald-300">
          Keys are stored in your browser localStorage only. They are sent to our
          API route as a request header solely to call the model provider on your
          behalf, and are never logged or saved on the server.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Google Gemini</span>
            {hydrated && keys.gemini.trim() ? (
              <Badge variant="success">
                <CheckCircle2 className="mr-1 h-3 w-3" /> Key set
              </Badge>
            ) : (
              <Badge variant="secondary">Required for live mode</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Generates the panel of AI users. The AI Studio free tier needs no
            credit card and is plenty for a demo.
          </p>
          <div className="space-y-2">
            <Label htmlFor="gemini">Gemini API key</Label>
            <div className="relative">
              <Input
                id="gemini"
                type={show.gemini ? "text" : "password"}
                value={keys.gemini}
                onChange={(e) => setKeys((k) => ({ ...k, gemini: e.target.value }))}
                placeholder="AIza..."
                autoComplete="off"
                spellCheck={false}
                className="pr-10 font-mono text-sm"
              />
              <button
                type="button"
                onClick={() => setShow((s) => ({ ...s, gemini: !s.gemini }))}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={show.gemini ? "Hide key" : "Show key"}
              >
                {show.gemini ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Get a free key at aistudio.google.com/apikey
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </CardContent>
      </Card>

      <div className="h-6" />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Anthropic Claude</span>
            {hydrated && keys.anthropic.trim() ? (
              <Badge variant="success">
                <CheckCircle2 className="mr-1 h-3 w-3" /> Key set
              </Badge>
            ) : (
              <Badge variant="secondary">Optional upgrade</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Optional. If set, the verdict and risky-assumptions step uses Claude
            for sharper strategic synthesis. Leave blank to synthesize with
            Gemini instead. The panel itself always uses Gemini.
          </p>
          <div className="space-y-2">
            <Label htmlFor="anthropic">Anthropic API key</Label>
            <div className="relative">
              <Input
                id="anthropic"
                type={show.anthropic ? "text" : "password"}
                value={keys.anthropic}
                onChange={(e) =>
                  setKeys((k) => ({ ...k, anthropic: e.target.value }))
                }
                placeholder="sk-ant-..."
                autoComplete="off"
                spellCheck={false}
                className="pr-10 font-mono text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setShow((s) => ({ ...s, anthropic: !s.anthropic }))
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={show.anthropic ? "Hide key" : "Show key"}
              >
                {show.anthropic ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          <a
            href="https://console.anthropic.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Get a key at console.anthropic.com
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </CardContent>
      </Card>

      <Separator className="my-8" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <Button onClick={save}>
            <Save className="h-4 w-4" />
            Save keys
          </Button>
          <Button variant="outline" onClick={reset}>
            <Trash2 className="h-4 w-4" />
            Clear keys
          </Button>
        </div>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          Back to the room
        </Link>
      </div>
    </div>
  );
}
