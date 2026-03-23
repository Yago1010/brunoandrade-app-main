//
//  AppPickerViewController.swift
//  GetOut
//
//  Family Activity Picker for Screen Time app selection
//

import UIKit
import SwiftUI
import FamilyControls

@available(iOS 15.0, *)
class AppPickerViewController: UIViewController {
  
  private var onSelectionComplete: ((FamilyActivitySelection) -> Void)?
  private var hostingController: UIHostingController<AppPickerView>?
  
  override func viewDidLoad() {
    super.viewDidLoad()
    
    setupView()
  }
  
  private func setupView() {
    view.backgroundColor = .systemBackground
    
    // Create SwiftUI view
    let pickerView = AppPickerView { [weak self] selection in
      self?.handleSelection(selection)
    }
    
    // Wrap in UIHostingController
    hostingController = UIHostingController(rootView: pickerView)
    
    guard let hostingController = hostingController else { return }
    
    addChild(hostingController)
    view.addSubview(hostingController.view)
    
    hostingController.view.translatesAutoresizingMaskIntoConstraints = false
    NSLayoutConstraint.activate([
      hostingController.view.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
      hostingController.view.bottomAnchor.constraint(equalTo: view.bottomAnchor),
      hostingController.view.leadingAnchor.constraint(equalTo: view.leadingAnchor),
      hostingController.view.trailingAnchor.constraint(equalTo: view.trailingAnchor)
    ])
    
    hostingController.didMove(toParent: self)
  }
  
  private func handleSelection(_ selection: FamilyActivitySelection) {
    print("📱 [AppPicker] Selection made: \(selection.applicationTokens.count) apps")
    onSelectionComplete?(selection)
  }
  
  func setOnSelectionComplete(_ callback: @escaping (FamilyActivitySelection) -> Void) {
    self.onSelectionComplete = callback
  }
}

// MARK: - SwiftUI View

@available(iOS 15.0, *)
struct AppPickerView: View {
  @State private var selection = FamilyActivitySelection()
  @Environment(\.presentationMode) var presentationMode
  
  var onSelection: (FamilyActivitySelection) -> Void
  
  var body: some View {
    NavigationView {
      VStack(spacing: 0) {
        // Header
        VStack(alignment: .leading, spacing: 8) {
          Text("Selecionar Apps para Bloquear")
            .font(.title2)
            .fontWeight(.bold)
          
          Text("Escolha os apps que serão bloqueados durante suas sessões de foco")
            .font(.subheadline)
            .foregroundColor(.secondary)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding()
        .background(Color(UIColor.systemBackground))
        
        // Family Activity Picker
        FamilyActivityPicker(selection: $selection)
          .onChange(of: selection) { newSelection in
            print("📝 [AppPicker] Selection changed: \(newSelection.applicationTokens.count) apps, \(newSelection.categoryTokens.count) categories")
          }
      }
      .navigationBarTitleDisplayMode(.inline)
      .toolbar {
        ToolbarItem(placement: .navigationBarLeading) {
          Button("Cancelar") {
            presentationMode.wrappedValue.dismiss()
          }
        }
        
        ToolbarItem(placement: .navigationBarTrailing) {
          Button("Concluir") {
            onSelection(selection)
            presentationMode.wrappedValue.dismiss()
          }
          .font(.system(size: 17, weight: .semibold))
          .disabled(selection.applicationTokens.isEmpty && selection.categoryTokens.isEmpty)
        }
      }
    }
  }
}

// MARK: - Preview

@available(iOS 15.0, *)
struct AppPickerView_Previews: PreviewProvider {
  static var previews: some View {
    AppPickerView { selection in
      print("Preview selection: \(selection)")
    }
  }
}
