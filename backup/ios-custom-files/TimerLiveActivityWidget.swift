//
//  TimerLiveActivityWidget.swift
//  TimerLiveActivity
//
//  Widget para Live Activity do timer
//

import ActivityKit
import SwiftUI
import WidgetKit

@available(iOS 16.1, *)
struct TimerLiveActivityWidget: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: TimerActivityAttributes.self) { context in
            // Lock Screen View - Design limpo e claro
            // Calcula endDate e startDate baseado em startTime e totalTime
            let startTimeSeconds = TimeInterval(context.state.startTime) / 1000.0
            let startDate = Date(timeIntervalSince1970: startTimeSeconds)
            let endDate = Date(timeIntervalSince1970: startTimeSeconds + TimeInterval(context.attributes.totalTime))
            
            VStack(alignment: .leading, spacing: 8) {
                // Título do protocolo
                Text(context.attributes.protocolTitle)
                    .font(.system(size: 15, weight: .semibold, design: .default))
                    .foregroundColor(.white)
                    .lineLimit(1)
                
                // Cronômetro regressivo grande com ícone
                HStack(alignment: .center, spacing: 8) {
                    Image(systemName: "timer")
                        .foregroundColor(.white)
                        .font(.system(size: 20, weight: .medium))
                    
                    // Timer regressivo - mostra 00:00 se já expirou
                    let now = Date()
                    if now < endDate {
                        Text(endDate, style: .timer)
                            .font(.system(size: 36, weight: .bold, design: .default))
                            .foregroundColor(.white)
                            .monospacedDigit()
                    } else {
                        // Timer expirado - mostra 00:00
                        Text("00:00")
                            .font(.system(size: 36, weight: .bold, design: .default))
                            .foregroundColor(.white)
                            .monospacedDigit()
                    }
                }
                
                // Horários fixos: start time - end time
                HStack(spacing: 4) {
                    Text(startDate, style: .time)
                        .font(.system(size: 13, weight: .regular))
                        .foregroundColor(.white.opacity(0.8))
                    
                    Text("-")
                        .font(.system(size: 13, weight: .regular))
                        .foregroundColor(.white.opacity(0.8))
                    
                    Text(endDate, style: .time)
                        .font(.system(size: 13, weight: .regular))
                        .foregroundColor(.white.opacity(0.8))
                }
                
                // Barra de progresso - calcula dinamicamente
                GeometryReader { geometry in
                    let currentTime = Date().timeIntervalSince1970
                    let elapsed = max(0, currentTime - startTimeSeconds)
                    let progress = min(1.0, max(0.0, elapsed / TimeInterval(context.attributes.totalTime)))
                    
                    ZStack(alignment: .leading) {
                        // Background da barra (branco semi-transparente)
                        RoundedRectangle(cornerRadius: 3)
                            .fill(Color.white.opacity(0.2))
                            .frame(height: 6)
                        
                        // Progresso (azul)
                        RoundedRectangle(cornerRadius: 3)
                            .fill(Color(red: 0.0, green: 0.52, blue: 1.0)) // #0084FF
                            .frame(
                                width: geometry.size.width * CGFloat(progress),
                                height: 6
                            )
                    }
                }
                .frame(height: 6)
            }
            .padding(16)
            .activityBackgroundTint(Color.black) // Background escuro #000
        } dynamicIsland: { context in
            // Calcula endDate e startDate baseado em startTime e totalTime
            let startTimeSeconds = TimeInterval(context.state.startTime) / 1000.0
            let startDate = Date(timeIntervalSince1970: startTimeSeconds)
            let endDate = Date(timeIntervalSince1970: startTimeSeconds + TimeInterval(context.attributes.totalTime))
            
            return DynamicIsland {
                // Expanded UI
                DynamicIslandExpandedRegion(.leading) {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(context.attributes.protocolTitle)
                            .font(.system(size: 13, weight: .semibold))
                            .foregroundColor(.white)
                            .lineLimit(1)
                        
                        // Timer regressivo - mostra 00:00 se já expirou
                        let now = Date()
                        if now < endDate {
                            Text(endDate, style: .timer)
                                .font(.system(size: 26, weight: .bold))
                                .foregroundColor(.white)
                                .monospacedDigit()
                        } else {
                            Text("00:00")
                                .font(.system(size: 26, weight: .bold))
                                .foregroundColor(.white)
                                .monospacedDigit()
                        }
                        
                        // Horários fixos
                        HStack(spacing: 3) {
                            Text(startDate, style: .time)
                                .font(.system(size: 11, weight: .regular))
                                .foregroundColor(.white.opacity(0.7))
                            Text("-")
                                .font(.system(size: 11, weight: .regular))
                                .foregroundColor(.white.opacity(0.7))
                            Text(endDate, style: .time)
                                .font(.system(size: 11, weight: .regular))
                                .foregroundColor(.white.opacity(0.7))
                        }
                    }
                }
                
                DynamicIslandExpandedRegion(.trailing) {
                    Spacer()
                }
                
                DynamicIslandExpandedRegion(.bottom) {
                    GeometryReader { geometry in
                        let currentTime = Date().timeIntervalSince1970
                        let elapsed = max(0, currentTime - startTimeSeconds)
                        let progress = min(1.0, elapsed / TimeInterval(context.attributes.totalTime))
                        
                        ZStack(alignment: .leading) {
                            RoundedRectangle(cornerRadius: 3)
                                .fill(Color.white.opacity(0.2))
                                .frame(height: 4)
                            
                            RoundedRectangle(cornerRadius: 3)
                                .fill(Color(red: 0.0, green: 0.52, blue: 1.0)) // #0084FF
                                .frame(
                                    width: geometry.size.width * CGFloat(progress),
                                    height: 4
                                )
                        }
                    }
                    .frame(height: 4)
                    .padding(.horizontal, 8)
                }
            } compactLeading: {
                Image(systemName: "timer")
                    .foregroundColor(.white)
                    .font(.system(size: 14, weight: .medium))
            } compactTrailing: {
                // Timer regressivo - mostra 00:00 se já expirou
                let now = Date()
                if now < endDate {
                    Text(endDate, style: .timer)
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(.white)
                        .monospacedDigit()
                } else {
                    Text("00:00")
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(.white)
                        .monospacedDigit()
                }
            } minimal: {
                Image(systemName: "timer")
                    .foregroundColor(.white)
                    .font(.system(size: 12, weight: .medium))
            }
        }
    }
    
}

@available(iOS 16.1, *)
@main
struct TimerLiveActivityWidgetBundle: WidgetBundle {
    var body: some Widget {
        TimerLiveActivityWidget()
    }
}

