//
//  WhaleWatcherWidget.swift
//  Whale Watcher Pro Widget Extension
//

import WidgetKit
import SwiftUI

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> SimpleEntry {
        SimpleEntry(date: Date(), alertCount: 0, latestAlert: nil, isMonitoring: false)
    }

    func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> ()) {
        let entry = SimpleEntry(date: Date(), alertCount: 3, latestAlert: "BONK +45%", isMonitoring: true)
        completion(entry)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> ()) {
        var entries: [SimpleEntry] = []
        
        // Load data from shared UserDefaults
        let sharedDefaults = UserDefaults(suiteName: "group.com.whalewatcher")
        let alertCount = sharedDefaults?.integer(forKey: "whale_alert_count") ?? 0
        let latestAlert = sharedDefaults?.string(forKey: "latest_alert")
        let isMonitoring = sharedDefaults?.bool(forKey: "is_monitoring") ?? false
        
        let currentDate = Date()
        let entry = SimpleEntry(
            date: currentDate,
            alertCount: alertCount,
            latestAlert: latestAlert,
            isMonitoring: isMonitoring
        )
        entries.append(entry)

        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }
}

struct SimpleEntry: TimelineEntry {
    let date: Date
    let alertCount: Int
    let latestAlert: String?
    let isMonitoring: Bool
}

struct WhaleWatcherWidgetEntryView : View {
    var entry: Provider.Entry
    @Environment(\.widgetFamily) var family

    var body: some View {
        switch family {
        case .systemSmall:
            SmallWidgetView(entry: entry)
        case .systemMedium:
            MediumWidgetView(entry: entry)
        default:
            SmallWidgetView(entry: entry)
        }
    }
}

struct SmallWidgetView: View {
    let entry: SimpleEntry
    
    var body: some View {
        VStack(spacing: 8) {
            // Header
            HStack {
                Image(systemName: "antenna.radiowaves.left.and.right")
                    .foregroundColor(entry.isMonitoring ? .cyan : .gray)
                Spacer()
                if entry.alertCount > 0 {
                    Text("\(entry.alertCount)")
                        .font(.system(size: 12, weight: .bold))
                        .foregroundColor(.white)
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2)
                        .background(Color.red)
                        .cornerRadius(10)
                }
            }
            
            Spacer()
            
            // Status
            VStack(spacing: 4) {
                Text(entry.isMonitoring ? "MONITORING" : "STANDBY")
                    .font(.system(size: 10, weight: .black))
                    .foregroundColor(entry.isMonitoring ? .cyan : .gray)
                
                if let alert = entry.latestAlert {
                    Text(alert)
                        .font(.system(size: 14, weight: .bold))
                        .foregroundColor(.white)
                        .lineLimit(1)
                }
            }
            
            Spacer()
        }
        .padding()
        .background(Color(red: 0.04, green: 0.06, blue: 0.10))
    }
}

struct MediumWidgetView: View {
    let entry: SimpleEntry
    
    var body: some View {
        HStack(spacing: 16) {
            // Left side - Status
            VStack(alignment: .leading, spacing: 8) {
                HStack {
                    Image(systemName: "antenna.radiowaves.left.and.right")
                        .foregroundColor(entry.isMonitoring ? .cyan : .gray)
                    Text("WHALE WATCHER")
                        .font(.system(size: 10, weight: .black))
                        .foregroundColor(.gray)
                }
                
                Spacer()
                
                Text(entry.isMonitoring ? "RADAR ACTIVE" : "RADAR STANDBY")
                    .font(.system(size: 14, weight: .black))
                    .foregroundColor(entry.isMonitoring ? .cyan : .gray)
                    
                Text("\(entry.alertCount) alerts today")
                    .font(.system(size: 12))
                    .foregroundColor(.gray)
            }
            
            Spacer()
            
            // Right side - Latest alert
            if let alert = entry.latestAlert {
                VStack(alignment: .trailing, spacing: 4) {
                    Text("LATEST")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(.gray)
                    Text(alert)
                        .font(.system(size: 16, weight: .bold))
                        .foregroundColor(.white)
                        .multilineTextAlignment(.trailing)
                }
            }
        }
        .padding()
        .background(Color(red: 0.04, green: 0.06, blue: 0.10))
    }
}

@main
struct WhaleWatcherWidget: Widget {
    let kind: String = "WhaleWatcherWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            WhaleWatcherWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Whale Watcher")
        .description("Monitor whale activity on Solana")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

struct WhaleWatcherWidget_Previews: PreviewProvider {
    static var previews: some View {
        WhaleWatcherWidgetEntryView(entry: SimpleEntry(
            date: Date(),
            alertCount: 3,
            latestAlert: "BONK +45%",
            isMonitoring: true
        ))
        .previewContext(WidgetPreviewContext(family: .systemSmall))
    }
}
