<?php

namespace Sanzgrapher\SwippableNotification;

use Filament\Contracts\Plugin;
use Filament\Panel;

class SwippableNotification implements Plugin
{
    public static function make(): static
    {
        return app(static::class);
    }

    public function getId(): string
    {
        return 'swippable-notification';
    }

    public function register(Panel $panel): void
    {
        //
    }

    public function boot(Panel $panel): void
    {
        // In the console the service provider has registered the assets already.
        if (! app()->runningInConsole()) {
            SwippableNotificationServiceProvider::registerAssets();
        }
    }
}
