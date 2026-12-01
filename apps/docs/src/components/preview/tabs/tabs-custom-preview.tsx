"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tailgrids/tabs";
import { Switch } from "@/components/tailgrids/switch";
import { cn } from "@/utils/cn";
import {
  BarChartSquare,
  Bell1,
  Shield1Check,
  UserMultiple1
} from "@tailgrids/icons";

export default function TabsCustomPreview() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Tabs
        defaultSelectedKey="dashboard"
        variant="line"
        className="border-none! p-0!"
      >
        <TabsList className="mx-auto w-fit rounded-full border border-border bg-muted p-1">
          {["dashboard", "messages", "settings"].map(tab => (
            <TabsTrigger
              key={tab}
              id={tab}
              className="rounded-full border-none px-5 py-2 text-sm font-medium text-foreground transition-all data-[selected=true]:bg-background data-[selected=true]:text-title data-[selected=true]:shadow-sm hover:text-title"
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-8">
          <TabsContent id="dashboard" className="p-0!">
            <div className="space-y-6 rounded-2xl border border-border bg-background p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-title">Overview</h3>
                  <p className="text-sm text-muted-foreground">
                    Your performance metrics for this week
                  </p>
                </div>
                <button className="text-sm font-medium text-muted-foreground">
                  View Report
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-border/50 bg-muted/50 p-4">
                  <div className="mb-2 flex items-center gap-3">
                    <div className="rounded-lg border border-border bg-background p-2">
                      <BarChartSquare className="size-5 text-foreground" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Revenue
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">
                      $24.5k
                    </span>
                    <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-600">
                      +12%
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-border/50 bg-muted/50 p-4">
                  <div className="mb-2 flex items-center gap-3">
                    <div className="rounded-lg border border-border bg-background p-2">
                      <UserMultiple1 className="size-5 text-muted-foreground" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      Users
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-title">1,234</span>
                    <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-600">
                      +8.4%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent id="messages" className="p-0!">
            <div className="space-y-6 rounded-2xl border border-border bg-background p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-title">Inbox</h3>
              </div>
              <div className="space-y-4">
                {[
                  {
                    name: "Alex Morgan",
                    msg: "Updated the design files for the new project.",
                    time: "2m ago",
                    initial: "A",
                    color: "bg-blue-100 text-blue-600"
                  },
                  {
                    name: "Sarah Chen",
                    msg: "Can we reschedule our meeting to tomorrow?",
                    time: "1h ago",
                    initial: "S",
                    color: "bg-orange-100 text-orange-600"
                  },
                  {
                    name: "Mike Ross",
                    msg: "Project deployment was successful!",
                    time: "3h ago",
                    initial: "M",
                    color: "bg-emerald-100 text-emerald-600"
                  }
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group flex cursor-pointer items-start gap-4 rounded-xl p-3 transition-colors hover:bg-accent"
                  >
                    <div
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                        item.color
                      )}
                    >
                      {item.initial}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-0.5 flex items-center justify-between">
                        <span className="text-sm font-medium text-title">
                          {item.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                      <p className="truncate text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                        {item.msg}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent id="settings" className="p-0!">
            <div className="space-y-6 rounded-2xl border border-border bg-background p-6 shadow-sm">
              <div>
                <h3 className="text-lg font-semibold text-title">
                  Account Settings
                </h3>
                <p className="text-sm text-muted-foreground">
                  Manage your account preferences
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-border bg-background p-2 text-muted-foreground">
                      <Bell1 className="size-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        Notifications
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Receive daily summaries
                      </div>
                    </div>
                  </div>
                  <Switch aria-label="Notifications" defaultSelected />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-border bg-background p-2 text-muted-foreground">
                      <Shield1Check className="size-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        Security
                      </div>
                      <div className="text-xs text-muted-foreground">
                        2FA Authentication
                      </div>
                    </div>
                  </div>
                  <Switch aria-label="Toggle" />
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
