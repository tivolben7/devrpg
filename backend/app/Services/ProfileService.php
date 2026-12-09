<?php

namespace App\Services;

use App\Models\Profile;
use App\Models\User;
use App\Models\UserSetting;

class ProfileService
{
    public function updateProfile(User $user, array $payload): array
    {
        $profile = Profile::firstOrCreate(['user_id' => $user->id], ['display_name' => $user->name]);

        if (isset($payload['displayName'])) {
            $name = mb_substr(trim((string) $payload['displayName']), 0, 80);
            $profile->display_name = $name !== '' ? $name : $user->name;
            $user->name = $profile->display_name;
            $user->save();
        }
        if (array_key_exists('goal', $payload)) {
            $profile->goal = $payload['goal'] !== null ? mb_substr((string) $payload['goal'], 0, 40) : null;
        }
        if (array_key_exists('bio', $payload)) {
            $profile->bio = $payload['bio'] !== null ? mb_substr((string) $payload['bio'], 0, 2000) : null;
        }
        if (isset($payload['avatarColor'])) {
            $color = (string) $payload['avatarColor'];
            $profile->avatar_color = preg_match('/^#[0-9a-fA-F]{6}$/', $color) ? $color : $profile->avatar_color;
        }
        $profile->save();

        return [
            'displayName' => $profile->display_name,
            'goal' => $profile->goal,
            'bio' => $profile->bio,
            'avatarColor' => $profile->avatar_color,
        ];
    }

    public function updateSettings(User $user, array $payload): array
    {
        $settings = UserSetting::firstOrCreate(['user_id' => $user->id]);

        if (isset($payload['theme']) && in_array($payload['theme'], ['dark', 'light'], true)) {
            $settings->theme = $payload['theme'];
        }
        if (isset($payload['sidebarCollapsed'])) {
            $settings->sidebar_collapsed = (bool) $payload['sidebarCollapsed'];
        }
        if (isset($payload['lessonFontSize']) && in_array($payload['lessonFontSize'], ['normal', 'large'], true)) {
            $settings->lesson_font_size = $payload['lessonFontSize'];
        }
        if (isset($payload['motion']) && in_array($payload['motion'], ['full', 'reduced'], true)) {
            $settings->motion = $payload['motion'];
        }
        if (isset($payload['explanationMode']) && in_array($payload['explanationMode'], ['standard', 'beginner'], true)) {
            $settings->explanation_mode = $payload['explanationMode'];
        }
        $settings->save();

        return [
            'theme' => $settings->theme,
            'sidebarCollapsed' => (bool) $settings->sidebar_collapsed,
            'lessonFontSize' => $settings->lesson_font_size,
            'motion' => $settings->motion,
            'explanationMode' => $settings->explanation_mode,
        ];
    }
}
