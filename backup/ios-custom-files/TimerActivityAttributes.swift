//
//  TimerActivityAttributes.swift
//  ProtocoloBruceWayne
//
//  Atributos para Live Activity do timer de tarefas
//  NOTA: Este arquivo deve estar em ambos os targets:
//  - ProtocoloBruceWayne (app principal) - para LiveActivities.swift usar
//  - TimerLiveActivity (Widget Extension) - para o Widget usar
//

import ActivityKit
import Foundation

@available(iOS 16.1, *)
struct TimerActivityAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var remainingTime: Int // em segundos
        var protocolTitle: String
        var startTime: Int64 // timestamp em milissegundos quando o timer iniciou
    }
    
    var protocolId: String
    var totalTime: Int // em segundos
    var protocolTitle: String
}

