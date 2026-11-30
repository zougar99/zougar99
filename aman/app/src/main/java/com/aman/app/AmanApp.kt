package com.aman.app

import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.aman.app.ui.dashboard.DashboardScreen
import com.aman.app.ui.dashboard.defaultFeatures
import com.aman.app.ui.navigation.AmanRoute
import com.aman.app.ui.placeholder.PlaceholderScreen

/**
 * Root of the app UI: owns the navigation graph.
 *
 * The layout is forced to right-to-left so the Arabic UI reads correctly
 * regardless of the device language. If you later want the layout to follow
 * the device locale instead, remove the [CompositionLocalProvider] below.
 */
@Composable
fun AmanApp() {
    val navController = rememberNavController()
    val features = defaultFeatures()

    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
        NavHost(
            navController = navController,
            startDestination = AmanRoute.Dashboard
        ) {
            composable(AmanRoute.Dashboard) {
                DashboardScreen(
                    onFeatureClick = { feature ->
                        navController.navigate(feature.route)
                    }
                )
            }

            // Placeholder destinations. Each real feature will replace its
            // placeholder screen in a later step (see README "Next steps").
            composable(AmanRoute.Alarm) {
                PlaceholderScreen(
                    feature = features.first { it.route == AmanRoute.Alarm },
                    onBack = { navController.popBackStack() }
                )
            }
            composable(AmanRoute.Camera) {
                PlaceholderScreen(
                    feature = features.first { it.route == AmanRoute.Camera },
                    onBack = { navController.popBackStack() }
                )
            }
            composable(AmanRoute.Vault) {
                PlaceholderScreen(
                    feature = features.first { it.route == AmanRoute.Vault },
                    onBack = { navController.popBackStack() }
                )
            }
            composable(AmanRoute.Wifi) {
                PlaceholderScreen(
                    feature = features.first { it.route == AmanRoute.Wifi },
                    onBack = { navController.popBackStack() }
                )
            }
        }
    }
}
