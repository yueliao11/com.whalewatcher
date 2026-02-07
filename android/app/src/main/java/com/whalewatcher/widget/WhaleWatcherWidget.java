package com.whalewatcher.widget;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

import com.whalewatcher.R;

/**
 * Whale Watcher Pro Widget Provider
 */
public class WhaleWatcherWidget extends AppWidgetProvider {
    
    private static final String PREFS_NAME = "WhaleWatcherPrefs";
    private static final String KEY_ALERT_COUNT = "alert_count";
    private static final String KEY_LATEST_ALERT = "latest_alert";
    private static final String KEY_IS_MONITORING = "is_monitoring";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        // Load data from SharedPreferences
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        int alertCount = prefs.getInt(KEY_ALERT_COUNT, 0);
        String latestAlert = prefs.getString(KEY_LATEST_ALERT, "No alerts");
        boolean isMonitoring = prefs.getBoolean(KEY_IS_MONITORING, false);

        // Update all widgets
        for (int appWidgetId : appWidgetIds) {
            updateWidget(context, appWidgetManager, appWidgetId, alertCount, latestAlert, isMonitoring);
        }
    }

    private void updateWidget(Context context, AppWidgetManager appWidgetManager, 
                              int appWidgetId, int alertCount, String latestAlert, boolean isMonitoring) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_whale_watcher);
        
        // Set alert count
        views.setTextViewText(R.id.alert_count, String.valueOf(alertCount));
        
        // Set latest alert
        views.setTextViewText(R.id.latest_alert, latestAlert);
        
        // Set monitoring status
        views.setTextViewText(R.id.status_text, isMonitoring ? "RADAR ACTIVE" : "STANDBY");
        views.setTextColor(R.id.status_text, isMonitoring ? 0xFF00F2FF : 0xFF64748B);
        
        // Update widget
        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    public static void updateWidgetData(Context context, int alertCount, String latestAlert, boolean isMonitoring) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = prefs.edit();
        editor.putInt(KEY_ALERT_COUNT, alertCount);
        editor.putString(KEY_LATEST_ALERT, latestAlert);
        editor.putBoolean(KEY_IS_MONITORING, isMonitoring);
        editor.apply();

        // Trigger widget update
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
        int[] appWidgetIds = appWidgetManager.getAppWidgetIds(
            new android.content.ComponentName(context, WhaleWatcherWidget.class)
        );
        
        if (appWidgetIds.length > 0) {
            WhaleWatcherWidget widget = new WhaleWatcherWidget();
            widget.onUpdate(context, appWidgetManager, appWidgetIds);
        }
    }
}
