package com.aman.app.ui.dashboard

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * ViewModel for the dashboard screen.
 *
 * The feature list is static for now. Later steps can load it from a
 * repository (e.g. to show per-feature status such as "armed" or
 * "monitoring") without changing the screen.
 */
class DashboardViewModel : ViewModel() {

    private val _features = MutableStateFlow(defaultFeatures())
    val features: StateFlow<List<Feature>> = _features.asStateFlow()
}
