<?php

namespace Sanzgrapher\SwippableNotification;

use Filament\Support\Assets\Css;
use Filament\Support\Assets\Js;
use Filament\Support\Facades\FilamentAsset;
use Illuminate\Support\ServiceProvider;

class SwippableNotificationServiceProvider extends ServiceProvider
{
    protected const DIST = __DIR__ . '/../resources/dist';

    public function boot(): void
    {
        if (! $this->app->runningInConsole()) {
            return;
        }

        // Panels are not booted in the console, so `php artisan filament:assets`
        // only finds the assets when they are registered here. On the web, the
        // plugin registers them for the panels that use it.
        static::registerAssets();

        // Kept for apps that publish the assets with `vendor:publish`.
        $this->publishes([
            self::DIST . '/init-swippable.js' => public_path('js/sanzgrapher/swippable-notification/init-swippable.js'),
            self::DIST . '/swippable-notification.css' => public_path('css/sanzgrapher/swippable-notification/swippable-notification-styles.css'),
        ], 'swippable-notification-assets');
    }

    public static function registerAssets(): void
    {
        FilamentAsset::register([
            Css::make('swippable-notification-styles', self::DIST . '/swippable-notification.css'),
            Js::make('init-swippable', self::DIST . '/init-swippable.js'),
        ], package: 'sanzgrapher/swippable-notification');
    }
}
