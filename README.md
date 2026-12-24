# Swippable Notification

A Filament package that adds swipe-to-close functionality to **all Filament notifications** - both popup toast notifications and database notifications. Swipe left or right to dismiss with a smooth animation.

![Swippable Notification](./resources/swippable-notification.png)

## Features

- Swipe notifications to dismiss them (80px threshold)
- Full mobile support with touch events
- Desktop support with mouse drag
- Works on BOTH popup and database notifications
- Visual cursor feedback (grab cursor while dragging)
- Zero configuration needed
- Auto-initializes on all notifications
- Smooth animations and transitions
- Non-intrusive - respects existing Filament styling

## Requirements

- PHP 8.2 or newer
- Filament 4 or 5

## Installation

```bash
composer require sanzgrapher/swippable-notification
php artisan filament:assets
```

New Filament apps run `filament:upgrade` after every Composer update, which publishes the assets for you.

## Usage

Register the plugin in your Filament `PanelProvider`:

```php
use Sanzgrapher\SwippableNotification\SwippableNotification;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            // ... other configuration ...
            ->plugins([
                SwippableNotification::make(),
            ]);
    }
}
```

That's it! All Filament notifications will now support swipe-to-close functionality.

## Notification Types Supported

### 1. Popup Toast Notifications

Standard Filament notifications that appear as toasts:

```php
Notification::make()
    ->title('Success!')
    ->body('Your action was completed successfully.')
    ->success()
    ->send();
```

### 2. Database Notifications

Filament database notifications in the notification modal:

```php
use Filament\Notifications\Notification;

$recipient = auth()->user();

Notification::make()
    ->title('Important Update')
    ->body('You have a new message')
    ->success()
    ->persistent()
    ->sendToDatabase($recipient);
```

## How It Works

1. One set of pointer listeners on the page handles mouse, touch and pen, for toasts and database notifications.
2. Notifications added later and pages opened in SPA mode work without any setup.
3. A horizontal movement is a swipe. A vertical movement still scrolls the list.
4. Past 80px, the notification slides out and is closed through Filament, so database notifications are deleted too.

## How to Swipe

**On Desktop:**

- Hover over notification → see **grab cursor** 🖐️
- Click and drag left or right → notification follows
- Drag > 80px → notification closes smoothly
- Drag < 80px → snaps back

**On Mobile:**

- Swipe left or right → works just like desktop drag
- Swipe > 80px → notification closes
- Swipe < 80px → snaps back

## Visual Feedback

- **Grab cursor**: Shows when hovering over notification (indicates it's swipeable)
- **Grabbing cursor**: Shows while actively dragging
- **While dragging**: Notification follows your finger/cursor with opacity fade
- **Closing**: Smooth slide-out animation with fade
- **Dragging class**: `.swippable-notification-dragging` applied to element
- **Closing class**: `.swippable-notification-closing` applied to element

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile, Android Firefox)

## Troubleshooting

### Notifications aren't swiping

1. Clear your browser cache
2. Run `php artisan filament:assets`, and make sure the plugin is registered in your `PanelProvider`
3. Check that JavaScript is enabled
4. Verify notifications are rendering with correct Filament classes

### Database notifications not swiping

Make sure the panel has `->databaseNotifications()` and that you send them with `sendToDatabase()`.

### Cursor not changing to grab

Make sure your CSS is loading properly. Check browser console for any CSS errors.

### Conflicts with other packages

This package is designed to be non-invasive and work alongside other Filament plugins. It only adds event listeners to notifications without modifying their structure.

## Examples

### Popup Toast Notification (Swipeable)

```php
use Filament\Notifications\Notification;

Notification::make()
    ->title('Success!')
    ->body('Your record was saved.')
    ->success()
    ->send();
```

### Database Notification (Swipeable)

```php
use Filament\Notifications\Notification;

Notification::make()
    ->title('New Message')
    ->body('You have received a new message.')
    ->sendToDatabase(auth()->user());
```

Both will have swipe-to-close functionality automatically!

## License

MIT

---

**Author:** Narayan Dhakal (sanzgrapher)
**Email:** narayandhakal09@duck.com
